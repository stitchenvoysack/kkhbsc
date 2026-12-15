#!/bin/bash
# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
python3 -m pip freeze
python3 packages/binary/scripts/python_file_lister.py bin/octobot_packages_files.txt
python3 packages/binary/scripts/fetch_nltk_data.py words $NLTK_DATA
python3 -m PyInstaller bin/start.spec --workpath installer
./dist/OctoBot --version
mv dist/OctoBot ./OctoBot_$BUILD_ARCH && rm -rf dist/
ls -al
