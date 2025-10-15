import { readFileSync } from "fs";
import { parse } from "toml";
import { resolve } from "path";

// Plugin to load TOML config
function viteTomlConfig(options: { path?: string; prefix?: string } = {}) {
    const configPath = options.path || resolve(process.cwd(), "config.toml");
    const prefix = options.prefix || "VITE_";

    return {
        name: "vite-plugin-toml-config",
        config() {
            try {
                const tomlContent = readFileSync(configPath, "utf-8");
                const parsed = parse(tomlContent);

                // Flatten nested objects with dot notation
                const flatten = (
                    obj: any,
                    parent = ""
                ): Record<string, string> => {
                    return Object.keys(obj).reduce((acc, key) => {
                        const value = obj[key];
                        const newKey = parent ? `${parent}_${key}` : key;

                        if (
                            typeof value === "object" &&
                            value !== null &&
                            !Array.isArray(value)
                        ) {
                            Object.assign(acc, flatten(value, newKey));
                        } else {
                            acc[newKey] = String(value);
                        }

                        return acc;
                    }, {} as Record<string, string>);
                };

                const flatConfig = flatten(parsed);

                // Create define object for Vite
                const define: Record<string, string> = {};
                Object.entries(flatConfig).forEach(([key, value]) => {
                    const envKey = `import.meta.env.${prefix}${key.toUpperCase()}`;
                    define[envKey] = JSON.stringify(value);
                });

                return { define };
            } catch (error) {
                console.warn(
                    `Warning: Could not load TOML config from ${configPath}`
                );
                return {};
            }
        },
    };
}

export default viteTomlConfig;
