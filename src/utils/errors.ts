

export class EnvNotFoundError extends Error {
  constructor(envKey?: string) {
    super();

    this.name = "EnvNotFoundError";
    this.message = envKey
      ? `❌ Missing environment variable "${envKey}".\n` +
        `👉 Please define it in your .env file or process environment.`
      : `❌ One or more required environment variables are missing.\n` +
        `👉 Please check your .env file or environment configuration.`;
  }
}


export class EnvTypeError extends Error {
  constructor(
    envKey?: string,
    expected?: string,
    received?: string
  ) {
    super();

    this.name = "EnvTypeError";
    this.message = envKey
      ? `⚠️ Invalid type for environment variable "${envKey}".\n` +
        `👉 Expected: ${expected ?? "unknown"}\n` +
        `👉 Received: ${received ?? "unknown"}`
      : `⚠️ One or more environment variables have invalid or unexpected types.\n` +
        `👉 Please verify your environment configuration.`;
  }
}


export class EnvParseError extends Error {
  constructor(envKey?: string, reason?: string) {
    super();

    this.name = "EnvParseError";
    this.message = envKey
      ? `💥 Failed to parse environment variable "${envKey}" as JSON.\n` +
        `👉 ${reason ?? "Invalid JSON format."}`
      : `💥 Failed to parse one or more environment variables as JSON.\n` +
        `👉 Invalid JSON format detected.`;
  }
}

