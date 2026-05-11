"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveItem = saveItem;
exports.removeItem = removeItem;
exports.restoreItem = restoreItem;
var api_js_1 = require("../utils/api.js");
var app_js_1 = require("../../app.js");
var modal_js_1 = require("./modal.js");
function saveItem() {
    return __awaiter(this, void 0, void 0, function () {
        var payload;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    payload = { isActive: true };
                    // Recupero dati in base alla sezione corrente
                    if (app_js_1.state.current === 'posts') {
                        payload.title = window.m_title.value;
                        payload.content = window.m_content.value;
                        payload.authorId = window.m_authorId.value;
                        payload.createdAt = new Date().toISOString();
                    }
                    if (app_js_1.state.current === 'comments') {
                        payload.postId = window.m_postId.value;
                        payload.userId = window.m_userId.value;
                        payload.body = window.m_body.value;
                    }
                    if (app_js_1.state.current === 'users') {
                        payload.username = window.m_username.value;
                        payload.email = window.m_email.value;
                        payload.roleId = window.m_roleId.value;
                    }
                    if (!app_js_1.state.editId) return [3 /*break*/, 2];
                    // UPDATE
                    return [4 /*yield*/, fetch("".concat(api_js_1.API, "/").concat(app_js_1.state.current, "/").concat(app_js_1.state.editId), {
                            method: 'PATCH',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload)
                        })];
                case 1:
                    // UPDATE
                    _a.sent();
                    return [3 /*break*/, 4];
                case 2:
                    // CREATE
                    payload.id = Date.now();
                    return [4 /*yield*/, fetch("".concat(api_js_1.API, "/").concat(app_js_1.state.current), {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload)
                        })];
                case 3:
                    _a.sent();
                    _a.label = 4;
                case 4:
                    (0, modal_js_1.closeModal)();
                    (0, app_js_1.fetchData)();
                    return [2 /*return*/];
            }
        });
    });
}
function removeItem(id) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!confirm('Eliminare elemento?'))
                        return [2 /*return*/];
                    return [4 /*yield*/, fetch("".concat(api_js_1.API, "/").concat(app_js_1.state.current, "/").concat(id), {
                            method: 'PATCH',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ isActive: false })
                        })];
                case 1:
                    _a.sent();
                    (0, app_js_1.fetchData)();
                    return [2 /*return*/];
            }
        });
    });
}
function restoreItem(id) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!confirm('Ripristinare elemento?'))
                        return [2 /*return*/];
                    return [4 /*yield*/, fetch("".concat(api_js_1.API, "/").concat(app_js_1.state.current, "/").concat(id), {
                            method: 'PATCH',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ isActive: true })
                        })];
                case 1:
                    _a.sent();
                    (0, app_js_1.fetchData)();
                    return [2 /*return*/];
            }
        });
    });
}
