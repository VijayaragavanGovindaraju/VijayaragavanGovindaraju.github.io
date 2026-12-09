"""Generate a medium error-correction QR with a four-module quiet zone."""
import json
import sys
from pathlib import Path

import qrcode

url = sys.argv[1]
code = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=4)
code.add_data(url)
matrix = code.get_matrix()
path = ''.join(f'M{x} {y}h1v1h-1z'
               for y, row in enumerate(matrix)
               for x, dark in enumerate(row) if dark)
Path('src/data/builderQr.ts').write_text(
    f'export const qrValue = {json.dumps(url)}\n'
    f'export const qrSize = {len(matrix)}\n'
    f'export const qrPath = {json.dumps(path)}\n',
    encoding='utf-8',
)
