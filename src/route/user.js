import express from "express";

const route = express.Router();

route.get("/:id", (req, res) => {
    res.send({
        message: "ok",
        status: 200,
        type: `get user ${req.params.id}`
    });
})

export default route;