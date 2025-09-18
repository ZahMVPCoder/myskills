echo "# myskills" >> README.md
git init
git add README.md

git config --global user.name "ZahMVPCoder"
git config --global user.email "zalst0056@launchpadphilly.org"

git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/ZahMVPCoder/myskills.git
git push -u origin main