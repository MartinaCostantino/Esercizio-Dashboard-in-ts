"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatDate = formatDate;
function formatDate(value) {
    return new Date(value).toLocaleString();
}
