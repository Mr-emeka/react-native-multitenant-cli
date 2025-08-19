#!/usr/bin/env node
import { Command } from "commander";
import chalk from "chalk";
import { execa } from "execa";
import fs from "fs-extra";
import path from "path";

const program = new Command();

program
  .argument("<name>", "Name of the new project")
  .option("--tenant <tenant>", "First tenant name", "default")
  .action(async (name, options) => {
    const projectPath = path.resolve(process.cwd(), name);
    console.log(chalk.blue(`Creating React Native project: ${name}`));

    // 1. Init RN project
    await execa("npx", ["@react-native-community/cli", "init", name], {
      stdio: "inherit", // streams logs directly to terminal
    });

    // 2. Setup first tenant
    const tenantPath = path.join(projectPath, "tenants", options.tenant);
    await fs.ensureDir(path.join(tenantPath, "assets"));
    await fs.writeJson(path.join(tenantPath, "config.json"), {
      name: options.tenant,
      colors: { primary: "#000000" },
    });

    // 3. Add scripts
    const pkgPath = path.join(projectPath, "package.json");
    const pkg = await fs.readJson(pkgPath);
    pkg.scripts[
      `android:${options.tenant}`
    ] = `node scripts/setup-tenant.js ${options.tenant} android && react-native run-android --mode=${options.tenant}Debug`;
    pkg.scripts[
      `ios:${options.tenant}`
    ] = `node scripts/setup-tenant.js ${options.tenant} ios && react-native run-ios --scheme ${options.tenant}Debug`;
    await fs.writeJson(pkgPath, pkg, { spaces: 2 });

    console.log(
      chalk.green(`✅ Project ${name} created with tenant "${options.tenant}"`)
    );
  });

program.parse();
