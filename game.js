/**
 * game.js
 * Main entry point for HEAT BALANCE (G0654).
 * Phase 1: Verifies canvas initialization and module loading.
 */
(function () {
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  // Draw initial Phase 1 confirmation screen
  ctx.fillStyle = "#101c2c";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#7cc4ff";
  ctx.font = "bold 32px Segoe UI, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("HEAT BALANCE (G0654)", canvas.width / 2, canvas.height / 2 - 20);

  ctx.fillStyle = "#b8d4f0";
  ctx.font = "16px Segoe UI, sans-serif";
  ctx.fillText(
    "Phase 1: Project Setup Complete — All modules loaded.",
    canvas.width / 2,
    canvas.height / 2 + 20
  );

  console.log("HEAT BALANCE (G0654) Phase 1 initialized:", window.HeatBalance);
})();
