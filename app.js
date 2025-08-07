// This file contains the JavaScript code that implements the functionality of the resume builder.

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('resume-form');
    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const formData = new FormData(form);
            const resumeData = {};
            formData.forEach((value, key) => {
                resumeData[key] = value;
            });
            localStorage.setItem('resumeData', JSON.stringify(resumeData));
            window.location.href = 'resume.html';
        });
    }

    // For resume.html page
    const resumeOutput = document.getElementById('resume-output');
    if (resumeOutput) {
        const data = JSON.parse(localStorage.getItem('resumeData') || '{}');
        if (Object.keys(data).length > 0) {
            // Helper to format lists as bullet points
            const formatList = (text) => {
                if (!text) return '';
                const items = text.split('\n').filter(line => line.trim() !== '');
                if (items.length === 1) return `<p>${items[0]}</p>`;
                return `<ul>${items.map(item => `<li>${item.trim()}</li>`).join('')}</ul>`;
            };

            // AI-like formal summary
            const formalSummary = data.summary
                ? `<p>${data.summary.charAt(0).toUpperCase() + data.summary.slice(1).replace(/\.$/, '')}.</p>`
                : '';

            resumeOutput.innerHTML = `
                <div class="resume-header">
                    <h2>${data.firstName || ''} ${data.middleName || ''} ${data.lastName || ''}</h2>
                </div>
                <div class="resume-contact">
                    ${data.phone || ''} &nbsp;|&nbsp; ${data.email || ''}
                </div>
                <div class="resume-address">
                   ${data.address || ''} 
                </div>
                
                <div class="resume-links">
                    ${data.linkedin ? `<a href="${data.linkedin}" target="_blank">LinkedIn</a>` : ''}
                    ${data.github ? `<a href="${data.github}" target="_blank">GitHub</a>` : ''}
                    ${data.website ? `<a href="${data.website}" target="_blank">Website</a>` : ''}
                </div>
                <hr>
                <div class="resume-section">
                    <div class="resume-section-title">Summary</div>
                    ${formalSummary}
                </div>
                <div class="resume-section">
                    <div class="resume-section-title">Education</div>
                    ${data.education ||''}&nbsp;- ${data.passedOut||'s'} 
                </div>
                <div class="resume-section">
                    <div class="resume-section-title">Experience</div>
                    ${formatList(data.experience)}
                </div>
                <div class="resume-section">
                    <div class="resume-section-title">Skills</div>
                    ${formatList(data.skills)}
                </div>
                ${data.projects ? `
                <div class="resume-section">
                    <div class="resume-section-title">Projects</div>
                    ${formatList(data.projects)}
                </div>` : ''}
                ${data.certifications ? `
                <div class="resume-section">
                    <div class="resume-section-title">Certifications</div>
                    ${formatList(data.certifications)}
                </div>` : ''}
                ${data.references ? `
                <div class="resume-section">
                    <div class="resume-section-title">References</div>
                    ${formatList(data.references)}
                </div>` : ''}
            `;
        }
    }
});