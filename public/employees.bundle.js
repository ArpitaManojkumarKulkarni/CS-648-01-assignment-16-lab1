/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/EmployeeAdd.jsx"
/*!*****************************!*\
  !*** ./src/EmployeeAdd.jsx ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ EmployeeAdd)\n/* harmony export */ });\nclass EmployeeAdd extends React.Component {\n  constructor() {\n    super();\n    this.handleSubmit = this.handleSubmit.bind(this);\n  }\n  handleSubmit(e) {\n    e.preventDefault();\n    const form = document.forms.employeeAdd;\n    const emp = {\n      firstName: form.firstName.value,\n      lastName: form.lastName.value,\n      age: parseInt(form.age.value),\n      dateOfJoining: form.dateOfJoining.value,\n      title: form.title.value,\n      department: form.department.value,\n      employeeType: form.employeeType.value\n    };\n    this.props.createEmployee(emp);\n    form.firstName.value = '';\n    form.lastName.value = '';\n    form.age.value = '';\n    form.dateOfJoining.value = '';\n    form.title.value = '';\n    form.department.value = '';\n    form.employeeType.value = '';\n  }\n  render() {\n    return /*#__PURE__*/React.createElement(\"form\", {\n      name: \"employeeAdd\",\n      onSubmit: this.handleSubmit\n    }, /*#__PURE__*/React.createElement(\"input\", {\n      name: \"firstName\",\n      placeholder: \"First Name\"\n    }), /*#__PURE__*/React.createElement(\"input\", {\n      name: \"lastName\",\n      placeholder: \"Last Name\"\n    }), /*#__PURE__*/React.createElement(\"input\", {\n      name: \"age\",\n      placeholder: \"Age\"\n    }), /*#__PURE__*/React.createElement(\"input\", {\n      name: \"dateOfJoining\",\n      placeholder: \"YYYY-MM-DD\"\n    }), /*#__PURE__*/React.createElement(\"input\", {\n      name: \"title\",\n      placeholder: \"Title\"\n    }), /*#__PURE__*/React.createElement(\"input\", {\n      name: \"department\",\n      placeholder: \"Department\"\n    }), /*#__PURE__*/React.createElement(\"input\", {\n      name: \"employeeType\",\n      placeholder: \"Employee Type\"\n    }), /*#__PURE__*/React.createElement(\"button\", null, \"Add\"));\n  }\n}\n\n//# sourceURL=webpack://module-01/./src/EmployeeAdd.jsx?\n}");

/***/ },

/***/ "./src/EmployeeFilter.jsx"
/*!********************************!*\
  !*** ./src/EmployeeFilter.jsx ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ EmployeeFilter)\n/* harmony export */ });\nclass EmployeeFilter extends React.Component {\n  render() {\n    return /*#__PURE__*/React.createElement(\"div\", null, \"This is a placeholder for the Employee Filter.\");\n  }\n}\n\n//# sourceURL=webpack://module-01/./src/EmployeeFilter.jsx?\n}");

/***/ },

/***/ "./src/EmployeeList.jsx"
/*!******************************!*\
  !*** ./src/EmployeeList.jsx ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ EmployeeList)\n/* harmony export */ });\n/* harmony import */ var _EmployeeFilter_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EmployeeFilter.jsx */ \"./src/EmployeeFilter.jsx\");\n/* harmony import */ var _EmployeeAdd_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./EmployeeAdd.jsx */ \"./src/EmployeeAdd.jsx\");\n\n\nfunction EmployeeRow(props) {\n  const emp = props.employee;\n  return /*#__PURE__*/React.createElement(\"tr\", null, /*#__PURE__*/React.createElement(\"td\", null, emp.id), /*#__PURE__*/React.createElement(\"td\", null, emp.firstName), /*#__PURE__*/React.createElement(\"td\", null, emp.lastName), /*#__PURE__*/React.createElement(\"td\", null, emp.age), /*#__PURE__*/React.createElement(\"td\", null, emp.dateOfJoining), /*#__PURE__*/React.createElement(\"td\", null, emp.title), /*#__PURE__*/React.createElement(\"td\", null, emp.department), /*#__PURE__*/React.createElement(\"td\", null, emp.employeeType), /*#__PURE__*/React.createElement(\"td\", null, emp.currentStatus));\n}\nfunction EmployeeTable(props) {\n  const rows = props.employees.map(e => /*#__PURE__*/React.createElement(EmployeeRow, {\n    key: e.id,\n    employee: e\n  }));\n  return /*#__PURE__*/React.createElement(\"table\", {\n    border: \"1\"\n  }, /*#__PURE__*/React.createElement(\"thead\", null, /*#__PURE__*/React.createElement(\"tr\", null, /*#__PURE__*/React.createElement(\"th\", null, \"ID\"), /*#__PURE__*/React.createElement(\"th\", null, \"First Name\"), /*#__PURE__*/React.createElement(\"th\", null, \"Last Name\"), /*#__PURE__*/React.createElement(\"th\", null, \"Age\"), /*#__PURE__*/React.createElement(\"th\", null, \"Date of Joining\"), /*#__PURE__*/React.createElement(\"th\", null, \"Title\"), /*#__PURE__*/React.createElement(\"th\", null, \"Department\"), /*#__PURE__*/React.createElement(\"th\", null, \"Employee Type\"), /*#__PURE__*/React.createElement(\"th\", null, \"Current Status\"))), /*#__PURE__*/React.createElement(\"tbody\", null, rows));\n}\nclass EmployeeList extends React.Component {\n  constructor() {\n    super();\n    this.state = {\n      employees: [{\n        id: 1,\n        firstName: 'Arpita',\n        lastName: 'Kulkarni',\n        age: 25,\n        dateOfJoining: '2024-01-15',\n        title: 'Employee',\n        department: 'IT',\n        employeeType: 'FullTime',\n        currentStatus: 1\n      }]\n    };\n    this.createEmployee = this.createEmployee.bind(this);\n  }\n  createEmployee(emp) {\n    emp.id = this.state.employees.length + 1;\n    emp.currentStatus = 1;\n    this.setState({\n      employees: [...this.state.employees, emp]\n    });\n  }\n  render() {\n    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(\"h1\", null, \"Employee Management System\"), /*#__PURE__*/React.createElement(_EmployeeFilter_jsx__WEBPACK_IMPORTED_MODULE_0__[\"default\"], null), /*#__PURE__*/React.createElement(\"hr\", null), /*#__PURE__*/React.createElement(EmployeeTable, {\n      employees: this.state.employees\n    }), /*#__PURE__*/React.createElement(\"hr\", null), /*#__PURE__*/React.createElement(_EmployeeAdd_jsx__WEBPACK_IMPORTED_MODULE_1__[\"default\"], {\n      createEmployee: this.createEmployee\n    }));\n  }\n}\n\n//# sourceURL=webpack://module-01/./src/EmployeeList.jsx?\n}");

/***/ },

/***/ "./src/employees.jsx"
/*!***************************!*\
  !*** ./src/employees.jsx ***!
  \***************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _EmployeeList_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EmployeeList.jsx */ \"./src/EmployeeList.jsx\");\n\nReactDOM.render(/*#__PURE__*/React.createElement(React.StrictMode, null, /*#__PURE__*/React.createElement(_EmployeeList_jsx__WEBPACK_IMPORTED_MODULE_0__[\"default\"], null)), document.getElementById('content'));\n\n//# sourceURL=webpack://module-01/./src/employees.jsx?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/employees.jsx");
/******/ 	
/******/ })()
;