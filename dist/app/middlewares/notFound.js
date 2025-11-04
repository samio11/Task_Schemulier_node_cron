"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundRoute = void 0;
const notFoundRoute = (req, res, next) => {
    return res.status(404).json({
        success: false,
        message: "Api not found...",
        error: "",
    });
};
exports.notFoundRoute = notFoundRoute;
