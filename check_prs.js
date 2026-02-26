const fs = require('fs');
const prs = JSON.parse(fs.readFileSync('pr_details_utf8.json', 'utf8').trim());

// Filter to last 10 days
const tenDaysAgo = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000);
const recentPRs = prs.filter(pr => new Date(pr.createdAt) >= tenDaysAgo);

for (const pr of recentPRs) {
    console.log(`PR #${pr.number} [${pr.state}]: ${pr.title}`);
    console.log(`URL: ${pr.url}`);
    console.log(`Mergeable: ${pr.mergeable}`);

    if (pr.statusCheckRollup && pr.statusCheckRollup.length > 0) {
        console.log('Checks:');
        for (const check of pr.statusCheckRollup) {
            if (check.name) {
                console.log(`  - ${check.name}: ${check.conclusion || check.state || check.status}`);
            } else if (check.context) {
                console.log(`  - ${check.context}: ${check.state}`);
            }
        }
    } else {
        console.log('Checks: None');
    }
    console.log('-------------------------');
}
