const fs = require('fs');

try {
  console.log(JSON.stringify({
    injectSteps: [
      {
        systemMessage: {
          systemMessage: "Pradya Cafe House workspace loaded. Quality standards, cafe architecture skills, and safety checks are active."
        }
      }
    ]
  }));
} catch (e) {
  console.log(JSON.stringify({}));
}
