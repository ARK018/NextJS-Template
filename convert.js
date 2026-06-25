import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, "../src");
const destDir = path.resolve(__dirname, "./src");

function walkDir(currentDir, callback) {
	const files = fs.readdirSync(currentDir);
	for (const file of files) {
		const fullPath = path.join(currentDir, file);
		const stat = fs.statSync(fullPath);
		if (stat.isDirectory()) {
			walkDir(fullPath, callback);
		} else {
			callback(fullPath);
		}
	}
}

function convertFile(filePath) {
	const relativePath = path.relative(srcDir, filePath);
	const targetPath = path.join(destDir, relativePath);
	const targetDir = path.dirname(targetPath);

	if (!fs.existsSync(targetDir)) {
		fs.mkdirSync(targetDir, { recursive: true });
	}

	const ext = path.extname(filePath);

	if (ext === ".ts" || ext === ".tsx") {
		const sourceCode = fs.readFileSync(filePath, "utf-8");
		
		// Transpile using TypeScript API to strip types but keep JSX intact
		const result = ts.transpileModule(sourceCode, {
			compilerOptions: {
				target: ts.ScriptTarget.ES2022,
				jsx: ts.JsxEmit.Preserve, // Keeps JSX (<div />) as-is
				module: ts.ModuleKind.ESNext,
				removeComments: false,
				newLine: ts.NewLineKind.LineFeed,
			},
		});

		// Clean up any imports pointing to ts/tsx if they exist (rare in ts projects)
		let cleanCode = result.outputText;
		cleanCode = cleanCode.replace(/\.tsx?/g, (m) => {
			if (m === ".tsx") return ".jsx";
			if (m === ".ts") return ".js";
			return m;
		});

		// Determine new extension: .ts -> .js, .tsx -> .jsx
		const newExt = ext === ".tsx" ? ".jsx" : ".js";
		const newTargetPath = targetPath.slice(0, -ext.length) + newExt;

		fs.writeFileSync(newTargetPath, cleanCode, "utf-8");
		console.log(`Transpiled: ${relativePath} -> ${path.relative(destDir, newTargetPath)}`);
	} else {
		// Non-TS files (CSS, etc.) - just copy
		fs.copyFileSync(filePath, targetPath);
		console.log(`Copied: ${relativePath}`);
	}
}

console.log("Starting full TypeScript to JavaScript migration...");
if (!fs.existsSync(destDir)) {
	fs.mkdirSync(destDir, { recursive: true });
}
walkDir(srcDir, convertFile);
console.log("Migration completed successfully!");
