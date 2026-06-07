#!/usr/bin/env sh

# 1. Check for unstaged changes in tracked files
if ! git diff --quiet --; then
  printf "❌ \033[0;31mError: You have unstaged changes.\033[0m\n" >&2
  printf "Please stage them (git add) or stash them before committing.\n" >&2
  exit 1
fi

# 2. Check for untracked files
if [ -n "$(git ls-files --others --exclude-standard)" ]; then
  printf "❌ \033[0;31mError: You have untracked files.\033[0m\n" >&2
  printf "Please add them or remove them before committing.\n" >&2
  exit 1
fi

exit 0
