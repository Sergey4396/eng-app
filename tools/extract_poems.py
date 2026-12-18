#!/usr/bin/env python3
"""Извлекает 26 сцен abcPoems (Swift/SpriteKit) в JSON + копирует нужные картинки и звуки."""
import re, os, json, glob, shutil, sys

SRC = '/Users/sergejrabinin/Desktop/abcPoems/abcPoems'
OUT = '/Users/sergejrabinin/Desktop/eng app/eng-app/public/poems'
LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

warnings = []

def warn(*a):
    s = ' '.join(str(x) for x in a)
    warnings.append(s)

def strip_comments(s):
    s = re.sub(r'/\*.*?\*/', '', s, flags=re.S)
    return '\n'.join(re.sub(r'//.*', '', line) for line in s.split('\n'))

def brace_block(s, open_idx):
    depth = 0; i = open_idx; instr = False
    while i < len(s):
        ch = s[i]
        if instr:
            if ch == '\\':
                i += 2; continue
            if ch == '"':
                instr = False
        else:
            if ch == '"':
                instr = True
            elif ch == '{':
                depth += 1
            elif ch == '}':
                depth -= 1
                if depth == 0:
                    return s[open_idx + 1:i], i
        i += 1
    raise ValueError('unbalanced braces')

def bracket_block(s, open_idx, o='[', c=']'):
    depth = 0; i = open_idx; instr = False
    while i < len(s):
        ch = s[i]
        if instr:
            if ch == '\\':
                i += 2; continue
            if ch == '"':
                instr = False
        else:
            if ch == '"':
                instr = True
            elif ch == o:
                depth += 1
            elif ch == c:
                depth -= 1
                if depth == 0:
                    return s[open_idx + 1:i], i
        i += 1
    raise ValueError('unbalanced brackets')

def paren_block(s, open_idx):
    return bracket_block(s, open_idx, '(', ')')

def find_funcs(s):
    out = {}
    for m in re.finditer(r'func\s+(\w+)\s*\([^)]*\)\s*(?:->\s*\w+\s*)?\{', s):
        body, _ = brace_block(s, m.end() - 1)
        out[m.group(1)] = body
    return out

def resolve_str(raw, letter):
    return raw.replace('\\(l)', letter).replace('\\(self.l)', letter)

def parse_images(text, letter):
    return [resolve_str(x, letter) for x in re.findall(r'SKTexture\(imageNamed:\s*"([^"]*)"\)', text)]

def split_args(s):
    args = []; depth = 0; cur = ''; instr = False; i = 0
    while i < len(s):
        ch = s[i]
        if instr:
            cur += ch
            if ch == '\\':
                cur += s[i + 1]; i += 2; continue
            if ch == '"':
                instr = False
        else:
            if ch == '"':
                instr = True; cur += ch
            elif ch in '([':
                depth += 1; cur += ch
            elif ch in ')]':
                depth -= 1; cur += ch
            elif ch == ',' and depth == 0:
                args.append(cur.strip()); cur = ''
            else:
                cur += ch
        i += 1
    if cur.strip():
        args.append(cur.strip())
    return args

def parse_named_args(content):
    """'width: w, height: h' -> {'width': 'w', 'height': 'h'}"""
    out = {}
    for part in split_args(content):
        if ':' in part:
            k, v = part.split(':', 1)
            out[k.strip()] = v.strip()
    return out

def parse_array_exprs(content):
    """Split an array literal content into element expressions at top-level commas."""
    return split_args(content)

def parse_adapt(body):
    """Возвращает {переменная: [значение для s=0, s=1, s=2]}."""
    arrays = {}
    for m in re.finditer(r'let\s+(\w+)\s*=\s*\[', body):
        content, _ = bracket_block(body, m.end() - 1)
        arrays[m.group(1)] = [x.strip() for x in parse_array_exprs(content)]
    overrides = {}
    for m in re.finditer(r'(\w+)\s*=\s*(\w+)\[s\]', body):
        var, arr = m.group(1), m.group(2)
        if arr in arrays and arrays[arr]:
            vals = arrays[arr]
            while len(vals) < 3:
                vals = vals + [vals[-1]]
            overrides[var] = vals[:3]
    return overrides

def parse_props(head):
    props = {}
    node_names = set()
    for m in re.finditer(r'^\s*var\s+(\w+)\s*=\s*([^\n]+?)\s*$', head, re.M):
        name, val = m.group(1), m.group(2).strip()
        if val == 'SKSpriteNode()':
            node_names.add(name); continue
        if val.startswith('[') or val in ('true', 'false') or val == '0':
            continue
        if name in ('timeNumber',):
            continue
        props[name] = val
    return props, node_names

def parse_add_all_nodes(body, letter, props):
    nodes = []
    by_id = {}
    local_vars = {}

    def get(name):
        if name not in by_id:
            n = {'id': name, 'image': None, 'width': None, 'height': None, 'x': None, 'y': None, 'z': 0, 'parent': None}
            by_id[name] = n
            nodes.append(n)
        return by_id[name]

    for raw_line in body.split('\n'):
        line = raw_line.strip().rstrip(';').strip()
        if not line:
            continue

        m = re.match(r'^(?:let|var)\s+(\w+)\s*=\s*SKSpriteNode\(imageNamed:\s*"([^"]*)"\)$', line)
        if m:
            n = get(m.group(1)); n['image'] = resolve_str(m.group(2), letter); continue
        m = re.match(r'^(\w+)\s*=\s*SKSpriteNode\(imageNamed:\s*"([^"]*)"\)$', line)
        if m:
            n = get(m.group(1)); n['image'] = resolve_str(m.group(2), letter); continue

        m = re.match(r'^(\w+)\s*=\s*SKSpriteNode\(color:', line)
        if m:
            n = get(m.group(1)); n['image'] = None
            i = line.find('CGSize(')
            if i >= 0:
                content, _ = paren_block(line, i + len('CGSize'))
                a = parse_named_args(content)
                n['width'] = a.get('width'); n['height'] = a.get('height')
            continue

        m = re.match(r'^(\w+)\.size\s*=\s*CGSize\(', line)
        if m:
            n = get(m.group(1))
            i = line.find('CGSize(')
            content, _ = paren_block(line, i + len('CGSize'))
            a = parse_named_args(content)
            n['width'] = a.get('width'); n['height'] = a.get('height')
            continue

        m = re.match(r'^(\w+)\.size\s*=\s*(\w+)\.size$', line)
        if m:
            n = get(m.group(1)); n['sizeFrom'] = m.group(2); continue

        m = re.match(r'^(\w+)\.position\s*=\s*CGPoint\(', line)
        if m:
            n = get(m.group(1))
            i = line.find('CGPoint(')
            content, _ = paren_block(line, i + len('CGPoint'))
            a = parse_named_args(content)
            n['x'] = a.get('x'); n['y'] = a.get('y')
            continue

        m = re.match(r'^(\w+)\.position\s*=\s*(\w+)\.position$', line)
        if m:
            n = get(m.group(1)); n['posFrom'] = m.group(2); continue

        m = re.match(r'^(\w+)\.zPosition\s*=\s*(-?[0-9.]+)$', line)
        if m:
            n = get(m.group(1)); n['z'] = float(m.group(2)); continue

        m = re.match(r'^(?:(\w+)\.)?addChild\((\w+)\)$', line)
        if m:
            parent = m.group(1)
            if parent == 'self':
                parent = None
            n = get(m.group(2)); n['parent'] = parent; continue

        m = re.match(r'^let\s+(\w+)\s*=\s*CGFloat\(([0-9.]+)\)$', line)
        if m:
            local_vars[m.group(1)] = m.group(2); continue

        warn(f'[{letter}] addAllNodes: не распознана строка: {line[:140]}')

    return nodes, local_vars

def parse_inner_ops(inner, letter):
    ops = []
    for st in [x.strip() for x in inner.split(';') if x.strip()]:
        m = re.match(r'^self\.(\w+)\.texture\s*=\s*SKTexture\(imageNamed:\s*"([^"]*)"\)$', st)
        if m:
            ops.append({'type': 'setTexture', 'node': m.group(1), 'image': resolve_str(m.group(2), letter)}); continue
        m = re.match(r'^self\.(\w+)\.isHidden\s*=\s*(true|false)$', st)
        if m:
            ops.append({'type': 'hidden', 'node': m.group(1), 'value': m.group(2) == 'true'}); continue
        m = re.match(r'^self\.(\w+)\(\)$', st)
        if m:
            ops.append({'type': 'call', 'anim': m.group(1)}); continue
        m = re.match(r'^(\w+)\(\)$', st)
        if m:
            ops.append({'type': 'call', 'anim': m.group(1)}); continue
        m = re.match(r'^playSoud\(soundName:\s*"([^"]*)"\)$', st)
        if m:
            ops.append({'type': 'sound', 'name': resolve_str(m.group(1), letter)}); continue
        warn(f'[{letter}] SKAction.run: не распознано: {st[:120]}')
    return ops

def preprocess_body(body):
    def repl(m):
        inner_lines = [x.strip() for x in m.group(2).split('\n') if x.strip()]
        return m.group(1) + ' ' + ' ; '.join(inner_lines) + ' }'
    return re.sub(r'(SKAction\.run\s*\{)([^{}]*)\}', repl, body)

def parse_anim(body, letter, func_name):
    body = preprocess_body(body)
    lines = [l.strip().rstrip(';').strip() for l in body.split('\n')]
    lines = [l for l in lines if l]
    ops = []
    frames_vars = {}
    actions = {}

    # J-подобный переключатель направлений
    if 'isJetLeft' in body:
        sets = []
        for m in re.finditer(r'frames\s*=\s*\[', body):
            content, _ = bracket_block(body, m.end() - 1)
            sets.append(parse_images(content, letter))
        m = re.search(r'(\w+)\.run\(SKAction\.animate\(with:\s*frames,\s*timePerFrame:\s*([0-9./]+)\)\)', body)
        if m and len(sets) >= 2:
            ops.append({'type': 'toggleAnimate', 'node': m.group(1), 'frameSets': [sets[0], sets[1]], 'timePerFrame': m.group(2)})
        else:
            warn(f'[{letter}] {func_name}: isJetLeft не распознан')
        for m in re.finditer(r'playSoud\(soundName:\s*"([^"]*)"\)', body):
            ops.append({'type': 'sound', 'name': resolve_str(m.group(1), letter)})
        return ops

    for line in lines:
        m = re.match(r'^(?:(?:let|var)\s+)?(\w+)\s*=\s*\[(.*)$', line)
        if m and 'SKTexture' in line:
            content, _ = bracket_block(line, line.index('['))
            frames_vars[m.group(1)] = parse_images(content, letter)
            continue

        m = re.match(r'^let\s+(\w+)\s*=\s*SKAction\.animate\(with:\s*(\w+),\s*timePerFrame:\s*([0-9./]+)\)$', line)
        if m:
            actions[m.group(1)] = {'type': 'animate', 'frames': frames_vars.get(m.group(2), []), 'timePerFrame': m.group(3)}
            continue

        m = re.match(r'^let\s+(\w+)\s*=\s*SKAction\.animate\(with:\s*\[', line)
        if m:
            content, _ = bracket_block(line, line.index('['))
            actions[m.group(1)] = {'type': 'animate', 'frames': parse_images(content, letter), 'timePerFrame': '1/60'}
            continue

        m = re.match(r'^let\s+(\w+)\s*=\s*SKAction\.moveTo\((x|y):\s*(.+?),\s*duration:\s*([0-9./]+)\)$', line)
        if m:
            actions[m.group(1)] = {'type': 'moveTo', 'axis': m.group(2), 'value': m.group(3).strip(), 'duration': m.group(4)}
            continue

        m = re.match(r'^let\s+(\w+)\s*=\s*SKAction\.scale\(by:\s*(.+?),\s*duration:\s*([0-9./]+)\)$', line)
        if m:
            actions[m.group(1)] = {'type': 'wait', 'duration': m.group(3)}
            continue

        m = re.match(r'^let\s+(\w+)\s*=\s*SKAction\.run\s*\{(.*)\}$', line)
        if m:
            actions[m.group(1)] = {'type': 'ops', 'ops': parse_inner_ops(m.group(2), letter)}
            continue

        m = re.match(r'^let\s+(\w+)\s*=\s*SKAction\.sequence\(\[(.*)\]\)$', line)
        if m:
            names = [x.strip() for x in m.group(2).split(',') if x.strip()]
            actions[m.group(1)] = {'type': 'sequence', 'items': [actions.get(n) for n in names if actions.get(n) is not None]}
            continue

        m = re.match(r'^let\s+(\w+)\s*=\s*SKAction\.repeat\((\w+),\s*count:\s*(\d+)\)$', line)
        if m:
            actions[m.group(1)] = {'type': 'repeat', 'action': actions.get(m.group(2)), 'count': int(m.group(3))}
            continue

        m = re.match(r'^let\s+(\w+)\s*=\s*SKAction\.wait\(forDuration:\s*([0-9./]+)\)$', line)
        if m:
            actions[m.group(1)] = {'type': 'wait', 'duration': m.group(2)}
            continue

        m = re.match(r'^(\w+)\.run\(SKAction\.animate\(with:\s*(\w+),\s*timePerFrame:\s*([0-9./]+)\)\)$', line)
        if m:
            ops.append({'type': 'animate', 'node': m.group(1), 'frames': frames_vars.get(m.group(2), []), 'timePerFrame': m.group(3)})
            continue

        m = re.match(r'^(\w+)\.run\(SKAction\.animate\(with:\s*\[', line)
        if m:
            content, _ = bracket_block(line, line.index('['))
            m2 = re.search(r'timePerFrame:\s*([0-9./]+)', line)
            ops.append({'type': 'animate', 'node': m.group(1), 'frames': parse_images(content, letter), 'timePerFrame': m2.group(1) if m2 else '1/60'})
            continue

        m = re.match(r'^(\w+)\.run\(SKAction\.sequence\(\[(.*)\]\)\)$', line)
        if m:
            names = [x.strip() for x in m.group(2).split(',') if x.strip()]
            ops.append({'type': 'sequence', 'target': m.group(1), 'items': [actions.get(n) for n in names if actions.get(n) is not None]})
            continue

        m = re.match(r'^(\w+)\.run\(SKAction\.repeat\((\w+),\s*count:\s*(\d+)\)\)$', line)
        if m:
            ops.append({'type': 'repeat', 'target': m.group(1), 'action': actions.get(m.group(2)), 'count': int(m.group(3))})
            continue

        m = re.match(r'^(\w+)\.run\((\w+)\)$', line)
        if m and m.group(2) in actions:
            ops.append({'type': 'runAction', 'target': m.group(1), 'action': actions[m.group(2)]})
            continue

        m = re.match(r'^(\w+)\.texture\s*=\s*SKTexture\(imageNamed:\s*"([^"]*)"\)$', line)
        if m:
            ops.append({'type': 'setTexture', 'node': m.group(1), 'image': resolve_str(m.group(2), letter)})
            continue

        m = re.match(r'^(\w+)\.isHidden\s*=\s*(true|false)$', line)
        if m:
            ops.append({'type': 'hidden', 'node': m.group(1), 'value': m.group(2) == 'true'})
            continue

        m = re.match(r'^playSoud\(soundName:\s*"([^"]*)"\)$', line)
        if m:
            ops.append({'type': 'sound', 'name': resolve_str(m.group(1), letter)})
            continue

        if line.startswith('print(') or line.startswith('//') or line in ('{', '}', '} else {', 'else{', '}else{'):
            continue
        warn(f'[{letter}] {func_name}: не распознана строка: {line[:140]}')

    return ops

def parse_touches(body, letter, anims):
    spaces = {}
    for m in re.finditer(r'let\s+(\w+)\s*=\s*touch\.location\(in:\s*self\.(\w+)\)', body):
        spaces[m.group(1)] = m.group(2)

    entries = []
    for m in re.finditer(r'if\s+([^{]+?)\s*\{', body + '}'):
        pass
    # обходим if-блоки вручную, отслеживая только верхний уровень
    for m in re.finditer(r'if\s+([^{}]+?)\s*\{', body):
        cond = ' '.join(m.group(1).split())
        b, _ = brace_block(body, m.end() - 1)
        hm = re.search(r'(\w+)\.frame\.contains\((\w+)\)', cond)
        if not hm:
            continue
        hit, loc = hm.group(1), hm.group(2)
        gm = re.search(r'canDoNewAction(\d)', cond)
        entry = {'hit': hit, 'space': spaces.get(loc)}  # space None => scene coords
        if gm:
            entry['guard'] = f'canDoNewAction{gm.group(1)}'
        wm = re.search(r'waitForNextAction(\d)\(timeToWait:\s*([0-9.]+)\)', b)
        if wm:
            entry['cooldown'] = {'slot': int(wm.group(1)), 'seconds': float(wm.group(2))}
        if 'restart()' in b:
            entry['kind'] = 'restart'
            entries.append(entry); continue
        calls = [c for c in re.findall(r'(\w+)\(\)', b) if c not in ('restart', 'playPoem')]
        # синтетическая анимация из инлайновых frames
        if 'SKTexture(' in b and 'SKAction.animate' in b:
            frames = [resolve_str(x, letter) for x in re.findall(r'SKTexture\(imageNamed:\s*"([^"]*)"\)', b)]
            tm = re.search(r'\.run\(SKAction\.animate\(with:\s*\w+,\s*timePerFrame:\s*([0-9./]+)\)\)', b)
            nm = re.search(r'(\w+)\.run\(SKAction\.animate', b)
            sm = re.search(r'playSoud\(soundName:\s*"([^"]*)"\)', b)
            name = f'__inline_{hit}'
            anims[name] = {
                'ops': [{'type': 'animate', 'node': nm.group(1) if nm else hit, 'frames': frames, 'timePerFrame': tm.group(1) if tm else '1/30'}]
                + ([{'type': 'sound', 'name': resolve_str(sm.group(1), letter)}] if sm else [])
            }
            entry['kind'] = 'anim'; entry['anims'] = [name]
            entries.append(entry); continue
        if calls:
            entry['kind'] = 'anim'; entry['anims'] = calls
            entries.append(entry); continue
        warn(f'[{letter}] touchesBegan: пустое действие для {hit}: {b.strip()[:100]}')
        entry['kind'] = 'anim'; entry['anims'] = []
        entries.append(entry)
    return entries

def sound_path(name, letter):
    if name == f'{letter}-letter':
        return f'letters/{name}.mp3'
    if name == letter:
        return f'poems/{letter}.mp3'
    return f'single/{name}.mp3'

def collect_images_and_sounds(scene, letter):
    images = set()
    sounds = set()
    for n in scene['nodes']:
        if n.get('image'):
            images.add(n['image'])
    for name, anim in scene['anims'].items():
        for op in anim['ops']:
            for x in op_images(op):
                images.add(x)
            for x in op_sounds(op):
                sounds.add(x)
    for op in scene['showPoem']['ops']:
        for x in op_images(op):
            images.add(x)
    # тексты/подписи из touches уже внутри anims
    images.discard(None)
    return sorted(images), sorted(sounds)

def op_images(op):
    res = []
    if not op:
        return res
    t = op.get('type')
    if t == 'animate':
        res += op.get('frames', [])
    elif t == 'toggleAnimate':
        for s in op.get('frameSets', []):
            res += s
    elif t == 'setTexture':
        res.append(op.get('image'))
    elif t == 'sequence':
        for it in op.get('items', []):
            res += op_images(it)
    elif t == 'repeat':
        res += op_images(op.get('action'))
    elif t == 'runAction':
        res += op_images(op.get('action'))
    elif t == 'ops':
        for it in op.get('ops', []):
            res += op_images(it)
    return res

def op_sounds(op):
    res = []
    if not op:
        return res
    t = op.get('type')
    if t == 'sound':
        res.append(op.get('name'))
    elif t == 'sequence':
        for it in op.get('items', []):
            res += op_sounds(it)
    elif t == 'repeat':
        res += op_sounds(op.get('action'))
    elif t == 'runAction':
        res += op_sounds(op.get('action'))
    elif t == 'ops':
        for it in op.get('ops', []):
            res += op_sounds(it)
    return res

def build_image_index():
    idx = {}
    for root, dirs, files in os.walk(os.path.join(SRC, 'Assets.xcassets')):
        if root.endswith('.imageset'):
            name = os.path.basename(root)[:-len('.imageset')]
            cands = [f for f in files if f.lower().endswith(('.png', '.jpg', '.jpeg'))]
            if cands:
                if name in idx:
                    warn('дубль imageset:', name, idx[name], os.path.join(root, cands[0]))
                idx[name] = os.path.join(root, cands[0])
    return idx

def main():
    img_index = build_image_index()
    os.makedirs(os.path.join(OUT, 'scenes'), exist_ok=True)
    os.makedirs(os.path.join(OUT, 'img'), exist_ok=True)
    os.makedirs(os.path.join(OUT, 'sounds', 'letters'), exist_ok=True)
    os.makedirs(os.path.join(OUT, 'sounds', 'poems'), exist_ok=True)
    os.makedirs(os.path.join(OUT, 'sounds', 'single'), exist_ok=True)

    used_images = {}
    used_sounds = set()

    for letter in LETTERS:
        path = os.path.join(SRC, f'{letter}GameScene.swift')
        s = strip_comments(open(path, encoding='utf-8').read())
        funcs = find_funcs(s)
        head = s.split('override func didMove')[0]
        props, node_names = parse_props(head)

        adapt = parse_adapt(funcs.get('adaptToDifferentScreens', ''))

        nodes, local_vars = parse_add_all_nodes(funcs.get('addAllNodes', ''), letter, props)
        # Все переменные сцены — в трёх вариантах (s=0: 16:9 телефон, s=1: iPhone X и новее, s=2: iPad).
        all_vars = {}
        for name, val in props.items():
            all_vars[name] = list(adapt.get(name, [val, val, val]))
        for name, val in local_vars.items():
            all_vars[name] = [val, val, val]

        anims = {}
        for fname, fbody in funcs.items():
            if fname in ('didMove', 'touchesBegan', 'update', 'addAllNodes', 'adaptToDifferentScreens', 'restart', 'playPoem', 'showPoem'):
                continue
            anims[fname] = {'ops': parse_anim(fbody, letter, fname)}

        show_poem = parse_anim(funcs.get('showPoem', ''), letter, 'showPoem')

        # restart: задержка звука поэмы и блокировка
        restart_body = funcs.get('restart', '')
        lock = 3.0
        delays = [float(x) for x in re.findall(r'asyncAfter\(deadline:\s*\.now\(\)\s*\+\s*([0-9.]+)', restart_body)]
        if delays:
            lock = max(delays)
        poem_delay = 0.5
        play_poem_body = funcs.get('playPoem', '')
        pd = [float(x) for x in re.findall(r'asyncAfter\(deadline:\s*\.now\(\)\s*\+\s*([0-9.]+)', play_poem_body)]
        if pd:
            poem_delay = pd[0]

        touches = parse_touches(funcs.get('touchesBegan', ''), letter, anims)

        scene = {
            'letter': letter,
            'nodes': nodes,
            'vars': all_vars,
            'anims': anims,
            'showPoem': {'ops': show_poem},
            'restart': {'sound': letter, 'soundDelay': poem_delay, 'lock': lock},
            'touches': touches,
        }
        images, sounds = collect_images_and_sounds(scene, letter)

        # пути к ресурсам
        image_urls = {}
        for name in images:
            if name not in img_index:
                warn(f'[{letter}] нет картинки: {name}')
                continue
            ext = os.path.splitext(img_index[name])[1].lower()
            fname = name + ext
            used_images[name] = img_index[name]
            image_urls[name] = f'/poems/img/{fname}'
        sound_urls = {}
        for name in sounds:
            p = sound_path(name, letter)
            sound_urls[name] = f'/poems/sounds/{p}'
            used_sounds.add((name, p))
        scene['imageUrls'] = image_urls
        scene['soundUrls'] = sound_urls
        scene['poemSoundUrl'] = f'/poems/sounds/poems/{letter}.mp3'
        used_sounds.add((letter, f'poems/{letter}.mp3'))

        json.dump(scene, open(os.path.join(OUT, 'scenes', f'{letter}.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        print(f'{letter}: nodes={len(nodes)} anims={len(anims)} touches={len(touches)} images={len(image_urls)} sounds={len(sound_urls)}')

    # копируем картинки
    for name, src in used_images.items():
        ext = os.path.splitext(src)[1].lower()
        shutil.copyfile(src, os.path.join(OUT, 'img', name + ext))
    # копируем звуки
    for name, rel in used_sounds:
        if rel.startswith('poems/'):
            src = os.path.join(SRC, 'sounds', 'poems', name + '.mp3')
        elif rel.startswith('letters/'):
            src = os.path.join(SRC, 'sounds', 'letters', name + '.mp3')
        else:
            src = os.path.join(SRC, 'sounds', 'single sounds', name + '.mp3')
        if not os.path.exists(src):
            warn('нет звука:', name, rel); continue
        shutil.copyfile(src, os.path.join(OUT, 'sounds', rel))
    # кнопки-буквы для меню
    btn = {}
    for letter in LETTERS:
        nm = f'{letter}-button'
        if nm in img_index:
            ext = os.path.splitext(img_index[nm])[1].lower()
            shutil.copyfile(img_index[nm], os.path.join(OUT, 'img', nm + ext))
            btn[letter] = f'/poems/img/{nm}{ext}'
        else:
            warn('нет кнопки', nm)
    if 'Main-background' in img_index:
        ext = os.path.splitext(img_index['Main-background'])[1].lower()
        shutil.copyfile(img_index['Main-background'], os.path.join(OUT, 'img', 'Main-background' + ext))
    json.dump(btn, open(os.path.join(OUT, 'letters.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

    print(f'\nimages copied: {len(used_images)}, sounds copied: {len(used_sounds)}')
    print('total size img:', round(sum(os.path.getsize(os.path.join(OUT, "img", f)) for f in os.listdir(os.path.join(OUT, "img"))) / 1048576, 1), 'MB')
    print('\nWARNINGS:', len(warnings))
    for w in warnings[:80]:
        print('  -', w)

if __name__ == '__main__':
    main()
