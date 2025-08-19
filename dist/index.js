#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var commander_1 = require("commander");
var chalk_1 = __importDefault(require("chalk"));
var add_tenant_1 = __importDefault(require("./add-tenant"));
var program = new commander_1.Command();
program
    .name("react-native-multitenant-cli")
    .description("CLI to manage tenants in a React Native project")
    .version("0.1.0");
program
    .command("add <tenant>")
    .description("Add a new tenant to your project")
    .action(function (tenant) {
    console.log(chalk_1.default.green("Adding tenant: ".concat(tenant)));
    (0, add_tenant_1.default)(tenant);
});
program.parse();
