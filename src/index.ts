#!/usr/bin/env node
import { Command } from "commander";
import chalk from "chalk";
import addTenant from "./add-tenant";

const program = new Command();

program
  .name("react-native-multitenant-cli")
  .description("CLI to manage tenants in a React Native project")
  .version("0.1.0");

program
  .command("add <tenant>")
  .description("Add a new tenant to your project")
  .action((tenant) => {
    console.log(chalk.green(`Adding tenant: ${tenant}`));
    addTenant(tenant);
  });

program.parse();
