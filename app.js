const fields = ["lrv", "urv", "current", "unit"].reduce((all, id) => {
  all[id] = document.getElementById(id);
  return all;
}, {});

const valueOutput = document.getElementById("value");
const statusOutput = document.getElementById("status");
const errorOutput = document.getElementById("error");

function formatNumber(number) {
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  }).format(number);
}

function calculate() {
  const lrv = Number(fields.lrv.value);
  const urv = Number(fields.urv.value);
  const current = Number(fields.current.value);
  const unit = fields.unit.value.trim();

  errorOutput.textContent = "";

  if (![lrv, urv, current].every(Number.isFinite) ||
      fields.lrv.value.trim() === "" ||
      fields.urv.value.trim() === "" ||
      fields.current.value.trim() === "") {
    valueOutput.textContent = "—";
    statusOutput.textContent = "Enter valid numeric values.";
    return;
  }

  if (urv <= lrv) {
    valueOutput.textContent = "—";
    statusOutput.textContent = "The range is not valid.";
    errorOutput.textContent = "URV must be greater than LRV.";
    return;
  }

  if (current < 0 || current > 24) {
    valueOutput.textContent = "—";
    statusOutput.textContent = "Current input is outside the supported 0–24 mA display range.";
    return;
  }

  const percent = ((current - 4) / 16) * 100;
  const processValue = lrv + (percent / 100) * (urv - lrv);
  valueOutput.textContent = `${formatNumber(processValue)}${unit ? ` ${unit}` : ""}`;
  statusOutput.textContent = `${formatNumber(current)} mA · ${formatNumber(percent)}% of span`;

  if (current < 4 || current > 20) {
    errorOutput.textContent = "Warning: loop current is outside the nominal 4–20 mA range. Interpret this reading using the transmitter and system documentation.";
  }
}

Object.values(fields).forEach((field) => {
  field.addEventListener("input", calculate);
});

calculate();
