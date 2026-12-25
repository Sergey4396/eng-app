"use strict";

const { Router } = require("express");
const { currentUser, loginUser, logoutRequest, registerUser, requireAuth } = require("../auth");
const { handle } = require("../http");

const router = Router();

router.post(
  "/register",
  handle(async (req, res) => {
    const result = await registerUser(req.body);
    res.status(201).json(result);
  }),
);

router.post(
  "/login",
  handle(async (req, res) => {
    const result = await loginUser(req.body);
    res.json(result);
  }),
);

router.post(
  "/logout",
  handle(async (req, res) => {
    await logoutRequest(req);
    res.status(204).end();
  }),
);

router.get(
  "/me",
  requireAuth,
  handle(async (req, res) => {
    res.json({ user: currentUser(req) });
  }),
);

module.exports = router;
