@echo off
cd /d "d:\web dev new\fat loss"

echo Initializing Git...
git init

echo Adding files...
git add .

echo Committing...
git commit -m "Initial commit of Fat Loss Diet Planner"

echo Renaming branch to main...
git branch -M main

echo Adding remote...
git remote remove origin
git remote add origin https://github.com/Gopika-Shaju/fat-loss-diet-plan.git

echo Pushing...
git push -u origin main

echo Done!
pause
