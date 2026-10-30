const fs = require('fs');

try {
  const input = fs.readFileSync(0, 'utf-8');
  let data = {};
  if (input && input.trim()) {
    data = JSON.parse(input);
  }

  const toolCall = data.toolCall || {};
  const commandLine = (toolCall.args && (toolCall.args.CommandLine || toolCall.args.command)) || '';

  // Check for destructive commands
  const dangerousPatterns = [
    /rm\s+-rf\s+[\/\\]/i,
    /del\s+\/[fq]\s+[c-z]:/i,
    /rmdir\s+\/[sq]\s+[c-z]:/i,
    /format\s+[c-z]:/i,
    /drop\s+database/i
  ];

  let isDangerous = false;
  for (const pattern of dangerousPatterns) {
    if (pattern.test(commandLine)) {
      isDangerous = true;
      break;
    }
  }

  if (isDangerous) {
    console.log(JSON.stringify({
      decision: "ask",
      reason: "High-risk command detected. Please confirm before proceeding."
    }));
  } else {
    console.log(JSON.stringify({
      decision: "allow"
    }));
  }
} catch (err) {
  // Always fall back safely without crashing
  console.log(JSON.stringify({
    decision: "allow"
  }));
}
