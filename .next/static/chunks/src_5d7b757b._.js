(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/axiosApi/user.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addUser",
    ()=>addUser,
    "deleteUserById",
    ()=>deleteUserById,
    "fetchUserById",
    ()=>fetchUserById,
    "fetchUsers",
    ()=>fetchUsers,
    "loadUser",
    ()=>loadUser,
    "login",
    ()=>login,
    "signupUser",
    ()=>signupUser,
    "updateUserById",
    ()=>updateUserById
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
const url = ("TURBOPACK compile-time value", "http://localhost:8000");
const getToken = ()=>localStorage.getItem("token");
const signupUser = async (data)=>{
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("".concat(url, "/signup"), data);
        localStorage.setItem("token", res.data.token);
        return res.data;
    } catch (error) {
        var _error_response;
        console.error("Signup error:", error);
        throw ((_error_response = error.response) === null || _error_response === void 0 ? void 0 : _error_response.data) || {
            message: "Signup failed."
        };
    }
};
const login = async (formData)=>{
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("".concat(url, "/login"), formData);
        localStorage.setItem("token", res.data.token);
        return res.data;
    } catch (error) {
        console.error("Login error:", error);
        throw error;
    }
};
const fetchUsers = async ()=>{
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("".concat(url, "/dashboard"), {
            headers: {
                Authorization: "Bearer ".concat(getToken())
            }
        });
        return res.data.users;
    } catch (error) {
        console.error("Error while loading users:", error);
        return [];
    }
};
const fetchUserById = async (id)=>{
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("".concat(url, "/userProfile/").concat(id), {
            headers: {
                Authorization: "Bearer ".concat(getToken())
            }
        });
        return res.data.user;
    } catch (error) {
        console.error("Error while fetching user:", error);
        return null;
    }
};
const updateUserById = async (id, updateData)=>{
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].put("".concat(url, "/admin/").concat(id), updateData, {
            headers: {
                Authorization: "Bearer ".concat(getToken())
            }
        });
        console.log("updated user", res.data.user);
        return res.data.user;
    } catch (error) {
        console.error("Error while updating user:", error);
        throw error;
    }
};
const deleteUserById = async (id)=>{
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete("".concat(url, "/admin/").concat(id), {
            headers: {
                Authorization: "Bearer ".concat(getToken())
            }
        });
        return res.data.message;
    } catch (error) {
        console.error("Error while deleting user:", error);
        throw error;
    }
};
const loadUser = async ()=>{
    const token = getToken();
    if (!token) return null;
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("".concat(url, "/verifyUser"), {
            headers: {
                Authorization: "Bearer ".concat(token)
            }
        });
        console.log("res data is", res.data);
        return res.data.user;
    } catch (error) {
        console.error("User verification failed:", error);
        return null;
    }
};
const addUser = async (data)=>{
    try {
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("".concat(url, "/signup"), data);
        return res.data;
    } catch (error) {
        var _error_response;
        console.error("addUser error:", error);
        throw ((_error_response = error.response) === null || _error_response === void 0 ? void 0 : _error_response.data) || {
            message: "addUser failed."
        };
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/components/CurrentUserCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CurrentUserCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module './currentUserCard.module.css'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
"use client";
;
;
function CurrentUserCard(param) {
    let { currentUser, onLogout, onAddUser } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: styles.currentUserWrapper,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: styles.userInfoSection,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: currentUser.profilePhotoUrl || "/defaultProfile.jpg",
                        alt: currentUser.firstName,
                        className: styles.currentUserImg
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/CurrentUserCard.tsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: styles.currentUserInfo,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Name:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/CurrentUserCard.tsx",
                                        lineNumber: 23,
                                        columnNumber: 13
                                    }, this),
                                    " ",
                                    currentUser.firstName,
                                    " ",
                                    currentUser.lastName
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/CurrentUserCard.tsx",
                                lineNumber: 22,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Email:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/CurrentUserCard.tsx",
                                        lineNumber: 26,
                                        columnNumber: 13
                                    }, this),
                                    " ",
                                    currentUser.email
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/CurrentUserCard.tsx",
                                lineNumber: 25,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Role:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/CurrentUserCard.tsx",
                                        lineNumber: 29,
                                        columnNumber: 13
                                    }, this),
                                    " ",
                                    currentUser.role
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/CurrentUserCard.tsx",
                                lineNumber: 28,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/CurrentUserCard.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/CurrentUserCard.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: styles.buttons,
                children: [
                    currentUser.role === "superAdmin" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: styles.addButton,
                        onClick: onAddUser,
                        children: "Add User"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/CurrentUserCard.tsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: styles.logoutButton,
                        onClick: onLogout,
                        children: "Logout"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/CurrentUserCard.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/CurrentUserCard.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/CurrentUserCard.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
_c = CurrentUserCard;
var _c;
__turbopack_context__.k.register(_c, "CurrentUserCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/dashboard/dashboard.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "addButton": "dashboard-module__XABe8G__addButton",
  "container": "dashboard-module__XABe8G__container",
  "currentUserImg": "dashboard-module__XABe8G__currentUserImg",
  "currentUserInfo": "dashboard-module__XABe8G__currentUserInfo",
  "currentUserWrapper": "dashboard-module__XABe8G__currentUserWrapper",
  "header": "dashboard-module__XABe8G__header",
  "logoutButton": "dashboard-module__XABe8G__logoutButton",
  "title": "dashboard-module__XABe8G__title",
  "userImg": "dashboard-module__XABe8G__userImg",
  "userInfo": "dashboard-module__XABe8G__userInfo",
  "userItem": "dashboard-module__XABe8G__userItem",
  "userList": "dashboard-module__XABe8G__userList",
});
}),
"[project]/src/app/dashboard/DashBoard.tsx [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

const e = new Error("Could not parse module '[project]/src/app/dashboard/DashBoard.tsx'\n\nExpected ',', got 'import'");
e.code = 'MODULE_UNPARSABLE';
throw e;
}),
]);

//# sourceMappingURL=src_5d7b757b._.js.map