"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatValue = formatValue;
exports.renderTable = renderTable;
var api_js_1 = require("../utils/api.js");
var app_js_1 = require("../../app.js");
var date_js_1 = require("../helpers/date.js");
function formatValue(key, value) {
    if (key === 'createdAt')
        return (0, date_js_1.formatDate)(value);
    if (key === 'isActive')
        return value ? '🟢 Attivo' : '🔴 Eliminato';
    if (key === 'content') {
        return "<span style=\"white-space: normal; display: block; max-width: 600px;\">".concat(value, "</span>");
    }
    return String(value);
}
function renderTable(data) {
    var thead = (0, api_js_1.getEl)('thead');
    var tbody = (0, api_js_1.getEl)('tbody');
    var titleEl = (0, api_js_1.getEl)('title');
    titleEl.innerText = (app_js_1.state.isTrash ? 'CESTINO ' : '') + app_js_1.state.current.toUpperCase();
    thead.innerHTML = '';
    tbody.innerHTML = '';
    if (!data.length) {
        tbody.innerHTML = '<tr><td colspan="100%">NESSUN RISULTATO</td></tr>';
        return;
    }
    var columnsMap = {
        posts: ['id', 'title', 'content', 'authorId', 'isActive', 'createdAt'],
        comments: ['id', 'postId', 'userId', 'body', 'isActive'],
        users: ['id', 'username', 'email', 'roleId', 'isActive'],
        roles: ['id', 'name', 'isActive']
    };
    var headers = columnsMap[app_js_1.state.current];
    thead.innerHTML = '<tr>' + headers.map(function (h) { return "<th>".concat(h.toUpperCase(), "</th>"); }).join('') + '<th>AZIONI</th></tr>';
    data.forEach(function (item) {
        var tr = document.createElement('tr');
        var actions = app_js_1.state.isTrash
            ? "<button onclick=\"restoreItem('".concat(item.id, "')\">Restore</button>")
            : "<button onclick='openModal(".concat(JSON.stringify(item), ")'>Edit</button>\n         <button onclick=\"removeItem('").concat(item.id, "')\">Delete</button>");
        var getUsername = function (id) {
            var user = app_js_1.state.usersCache.find(function (u) { return String(u.id) === String(id); });
            return user ? user.username : id;
        };
        tr.innerHTML = headers.map(function (h) {
            var _a;
            var value = (_a = item[h]) !== null && _a !== void 0 ? _a : '';
            if (app_js_1.state.current === 'posts' && h === 'authorId')
                value = getUsername(item.authorId);
            if (app_js_1.state.current === 'comments' && h === 'userId')
                value = getUsername(item.userId);
            return "<td>".concat(formatValue(h, value), "</td>");
        }).join('') + "<td>".concat(actions, "</td>");
        tbody.appendChild(tr);
    });
}
