# 发版步骤

1. 要发的修复都合进 `main`，`npm test` 全绿。
2. 改 `package.json` 的版本号，在 `CHANGELOG.md` 最上面加一节，写清这一版修了什么、加了什么。
3. 写一份发版说明放在 `交付/发版说明-<版本>.md`，给志愿者群看的，说人话。
4. 打带注释的 tag：`git tag -a v<版本> -m "椴树图书角 <版本>"`。
5. 推送：`git push origin main v<版本>`。
6. 合并过的分支本地和 origin 上都删掉；没合并的别动。
