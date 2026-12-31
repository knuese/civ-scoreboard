git worktree add /tmp/gh-pages gh-pages

cp -r dist/client/. /tmp/gh-pages/

cd /tmp/gh-pages
git add -A
git commit -m "deploy website"
git push origin gh-pages

cd -
git worktree remove /tmp/gh-pages
