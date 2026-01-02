
import { getUncachableGitHubClient } from './server/github-client';
import { execSync } from 'child_process';

async function pushToGitHub() {
  try {
    const octokit = await getUncachableGitHubClient();
    
    // Get user info to create repo name
    const { data: user } = await octokit.users.getAuthenticated();
    const repoName = 'TrueSight';
    const description = 'AI-powered security application for identifying deepfakes and analyzing social media profiles.';

    console.log(`Creating repository: ${repoName}...`);
    
    let repo;
    try {
      const { data } = await octokit.repos.createForAuthenticatedUser({
        name: repoName,
        description,
        private: false, // Change to true if you want it private
      });
      repo = data;
      console.log(`Repository created: ${repo.html_url}`);
    } catch (err: any) {
      if (err.status === 422) {
        console.log('Repository already exists on GitHub.');
        const { data } = await octokit.repos.get({
          owner: user.login,
          repo: repoName,
        });
        repo = data;
      } else {
        throw err;
      }
    }

    // Initialize local git if needed
    console.log('Initializing local git and pushing code...');
    try {
      execSync('git init');
      execSync('git add .');
      execSync('git commit -m "Initial commit from TrueSight"');
      execSync('git branch -M main');
      
      // Add remote (remove first if exists)
      try {
        execSync('git remote remove origin');
      } catch (e) {}
      
      // Use the access token in the URL for authentication if needed, 
      // but since we are in Replit with a connector, standard push might work if git is configured.
      // However, a more reliable way in this environment is using the authenticated URL.
      const accessToken = await (octokit as any).auth();
      const remoteUrl = `https://x-access-token:${accessToken}@github.com/${user.login}/${repoName}.git`;
      
      execSync(`git remote add origin ${remoteUrl}`);
      execSync('git push -u origin main');
      
      console.log('Successfully pushed to GitHub!');
    } catch (err: any) {
      console.error('Error during git operations:', err.message);
      // Fallback: If push fails due to existing history, try force push if appropriate
      // execSync('git push -f -u origin main');
    }

  } catch (error) {
    console.error('Failed to push to GitHub:', error);
  }
}

pushToGitHub();
