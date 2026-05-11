"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateNavbar = updateNavbar;
exports.logout = logout;
var app_js_1 = require("../../app.js");
var api_js_1 = require("../utils/api.js");
function updateNavbar() {
    if (app_js_1.state.loggedUser) {
        (0, api_js_1.getEl)('loggedUsername').innerText = app_js_1.state.loggedUser.username;
    }
}
function logout() {
    localStorage.removeItem('loggedUser');
    location.reload();
}
