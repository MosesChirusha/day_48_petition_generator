function generatePetition() {

  const title = val("title");
  const authority = val("authority");
  const community = val("community");
  const problem = val("problem");
  const request = val("request");
  const reasons = val("reasons");
  const contactName = val("contactName");
  const contactInfo = val("contactInfo");

  if (!title || !authority || !community || !problem || !request) {
    alert("Please fill all required fields.");
    return;
  }

  const today = new Date().toLocaleDateString();

  const text = `
PETITION: ${title}

Date: ${today}

To: ${authority}

We, the undersigned members of ${community}, respectfully submit this petition regarding the following issue:

Problem Statement:
${problem}

Requested Action:
We formally request that your office take the following action:
${request}

Justification:
${reasons}

We believe this action will significantly benefit the community and contribute to improved public outcomes.

Primary Contact:
${contactName}
${contactInfo}

Signatures:
1. ______________________
2. ______________________
3. ______________________
4. ______________________
5. ______________________

Thank you for your attention and service.
`;

  document.getElementById("output").textContent = text;
  document.getElementById("outputSection").classList.remove("hidden");
}

function val(id) {
  return document.getElementById(id).value.trim();
}

function copyText() {
  const text = document.getElementById("output").textContent;
  navigator.clipboard.writeText(text);
  alert("Copied to clipboard");
}

function downloadText() {
  const text = document.getElementById("output").textContent;
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "petition.txt";
  a.click();

  URL.revokeObjectURL(url);
}
