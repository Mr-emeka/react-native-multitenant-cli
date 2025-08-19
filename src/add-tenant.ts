import fs from "fs-extra";
import path from "path";

export default async function addTenant(tenant: string) {
  const projectRoot = process.cwd();
  const tenantPath = path.join(projectRoot, "tenants", tenant);

  if (await fs.pathExists(tenantPath)) {
    console.log(`⚠️ Tenant "${tenant}" already exists`);
    return;
  }

  await fs.ensureDir(path.join(tenantPath, "assets"));
  await fs.writeJson(path.join(tenantPath, "config.json"), {
    name: tenant,
    colors: { primary: "#123456" }
  });

  // Extend package.json
  const pkgPath = path.join(projectRoot, "package.json");
  const pkg = await fs.readJson(pkgPath);
  pkg.scripts[`android:${tenant}`] =
    `node scripts/setup-tenant.js ${tenant} android && react-native run-android --mode=${tenant}Debug`;
  pkg.scripts[`ios:${tenant}`] =
    `node scripts/setup-tenant.js ${tenant} ios && react-native run-ios --scheme ${tenant}Debug`;
  await fs.writeJson(pkgPath, pkg, { spaces: 2 });

  console.log(`✅ Tenant "${tenant}" added`);
}
