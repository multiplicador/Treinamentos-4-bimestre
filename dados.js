import pandas as pd
import json
import os

print("Files in cwd:", os.listdir('.'))

filepath = '(ATUALIZADA) Planilha Mestre Multiplicadores.xlsx'
df = pd.read_excel(filepath, sheet_name='PLANILHA MESTRE MULTIPLICADORES', header=8, dtype={'CPF': str})

def clean_str(val):
    if pd.isna(val):
        return ''
    return ' '.join(str(val).replace('\xa0', ' ').strip().split())

def norm_status(val):
    s = clean_str(val).upper()
    return 0 if s == 'OK' else 1  # 0 = OK, 1 = NÃO

seen = {}
for _, row in df.iterrows():
    nome = clean_str(row['Nome']).upper()
    unidade = clean_str(row['Unidade']).upper()
    s = norm_status(row['STATUS 4º TRIMESTRE'])
    key = (nome, unidade)
    if key not in seen or s < seen[key]['s']:
        seen[key] = {'n': nome, 's': s, 'u': unidade}

dados_list = sorted(seen.values(), key=lambda x: (x['u'], x['n']))

js_content = "var DADOS=" + json.dumps(dados_list, ensure_ascii=False, separators=(',', ':')) + ";\n"

with open('dados.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"Arquivo dados.js gerado com {len(dados_list)} registros.")
print(f"OK: {sum(1 for x in dados_list if x['s'] == 0)} | NÃO: {sum(1 for x in dados_list if x['s'] == 1)}")
