const fs = require('fs');
const prs = JSON.parse(fs.readFileSync('pr_details_utf8.json', 'utf8').trim());

const tenDaysAgo = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000);
const recentPRs = prs.filter(pr => new Date(pr.createdAt) >= tenDaysAgo);

let report = '# PR Status Report\n\n';

for (const pr of recentPRs) {
    report += `## PR #${pr.number}: ${pr.title} [${pr.state}]\n`;
    report += `- **URL:** ${pr.url}\n`;
    report += `- **Mergeable:** ${pr.mergeable}\n`;

    if (pr.statusCheckRollup && pr.statusCheckRollup.length > 0) {
        const failedChecks = pr.statusCheckRollup.filter(c =>
            (c.conclusion === 'FAILURE' || c.state === 'FAILURE' || c.status === 'FAILURE')
        );

        if (failedChecks.length > 0) {
            report += `- **Failing Checks:**\n`;
            for (const check of failedChecks) {
                const name = check.name || check.context;
                report += `  - ${name}\n`;
            }
        } else {
            report += `- **Failing Checks:** None (All passed or skipped)\n`;
        }
    } else {
        report += `- **Checks:** None\n`;
    }
    report += '\n';
}

fs.writeFileSync('prs_report.md', report);
console.log('Report generated at prs_report.md');
