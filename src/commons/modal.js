"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openModal = openModal;
exports.closeModal = closeModal;
var api_js_1 = require("../utils/api.js");
var app_js_1 = require("../../app.js");
function openModal(item) {
    if (item === void 0) { item = null; }
    (0, api_js_1.getEl)('modal').style.display = 'flex';
    ['posts', 'comments', 'users'].forEach(function (f) {
        var el = document.getElementById('form-' + f);
        if (el)
            el.style.display = 'none';
    });
    var form = document.getElementById('form-' + app_js_1.state.current);
    if (form)
        form.style.display = 'flex';
    if (item) {
        app_js_1.state.editId = item.id;
        if (app_js_1.state.current === 'posts') {
            var post = item;
            window.m_title.value = post.title || '';
            window.m_content.value = post.content || '';
            window.m_authorId.value = post.authorId || '';
        }
        // ... rest of item mapping logic for comments and users
    }
    else {
        app_js_1.state.editId = null;
        document.querySelectorAll('.modal-content input, .modal-content textarea').forEach(function (i) { return (i.value = ''); });
    }
}
function closeModal() {
    (0, api_js_1.getEl)('modal').style.display = 'none';
}
