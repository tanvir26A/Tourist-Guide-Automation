import { GuideData } from "../types";

// Helper to reconstruct the text format the user originally liked
export const formatReportToString = (data: GuideData): string => {
  let text = "";

  // History
  text += `${data.emoji} ${data.history.title}\n`;
  data.history.content.forEach(p => {
    text += `${p}\n`;
  });
  text += "\n";

  // Language Guide
  text += `${data.emoji} ${data.languageGuide.title}\n`;
  text += "(So you can greet locals 😊)\n";
  text += "Basic Greetings\n";
  text += "English | Native | Pronunciation\n";
  data.languageGuide.greetings.forEach(g => {
    text += `${g.english} | ${g.native} | ${g.pronunciation}\n`;
  });
  text += "\n";

  // Phrases
  text += `${data.emoji} ${data.phrases.title}\n`;
  text += "Say these while guiding:\n\n";
  data.phrases.items.forEach(p => {
    text += `${p.english}\n`;
    text += `${p.native}\n`;
    text += `(${p.pronunciation})\n\n`;
  });

  // Quick Facts
  text += `${data.emoji} Quick Facts to Impress\n`;
  Object.entries(data.quickFacts).forEach(([key, value]) => {
    text += `${key}: ${value}\n`;
  });
  text += "\n";

  // Fun Facts
  text += `${data.emoji} ${data.funFacts.title}\n`;
  data.funFacts.items.forEach(f => {
    text += `${f.title}\n`;
    text += `${f.description}\n\n`;
  });

  return text;
};

export const generatePDF = (data: GuideData) => {
  const { jspdf } = window;
  if (!jspdf) {
    console.error("jsPDF not loaded");
    return;
  }

  const content = formatReportToString(data);
  const doc = new jspdf.jsPDF();
  
  // Set fonts
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  const margin = 15;
  const pageWidth = doc.internal.pageSize.getWidth();
  const maxLineWidth = pageWidth - (margin * 2);

  const splitText = doc.splitTextToSize(content, maxLineWidth);
  
  // Add Title
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text(`Tourist Guide: ${data.country}`, margin, 20);
  
  // Add Content
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  
  let yPosition = 30;
  
  // Loop through lines to handle pagination
  for (let i = 0; i < splitText.length; i++) {
    if (yPosition > 280) { // Check for end of page
      doc.addPage();
      yPosition = 20;
    }
    doc.text(splitText[i], margin, yPosition);
    yPosition += 5; // Line height
  }

  doc.save(`${data.country}_Guide.pdf`);
};