"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePaginationState = updatePaginationState;
exports.changePage = changePage;
exports.goToPage = goToPage;
exports.goToLast = goToLast;
var app_js_1 = require("../../app.js");
var api_js_1 = require("../utils/api.js");
function updatePaginationState() {
    (0, api_js_1.getEl)('firstBtn').disabled = app_js_1.state.page <= 1;
    (0, api_js_1.getEl)('prevBtn').disabled = app_js_1.state.page <= 1;
    (0, api_js_1.getEl)('nextBtn').disabled = app_js_1.state.page >= app_js_1.state.totalPages;
    (0, api_js_1.getEl)('lastBtn').disabled = app_js_1.state.page >= app_js_1.state.totalPages;
    (0, api_js_1.getEl)('pageInfo').innerText = "".concat(app_js_1.state.page, "/").concat(app_js_1.state.totalPages);
}
function changePage(dir) {
    app_js_1.state.page += dir;
    if (app_js_1.state.page < 1)
        app_js_1.state.page = 1;
    if (app_js_1.state.page > app_js_1.state.totalPages)
        app_js_1.state.page = app_js_1.state.totalPages;
    (0, app_js_1.fetchData)();
}
function goToPage(page) {
    if (page >= 1 && page <= app_js_1.state.totalPages) {
        app_js_1.state.page = page;
        (0, app_js_1.fetchData)();
    }
}
function goToLast() {
    app_js_1.state.page = app_js_1.state.totalPages;
    (0, app_js_1.fetchData)();
}
