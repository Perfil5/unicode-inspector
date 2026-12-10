# Unicode Inspector

Ferramenta web local para inspecionar pontos de código Unicode e experimentar 37 amostras de escrita no dispositivo atual. O projeto usa somente HTML, CSS e JavaScript nativos; não depende de internet, bibliotecas, instalação ou serviços externos.

## Como usar

1. Baixe os arquivos do projeto, mantenha todos na mesma pasta e abra `index.html` em um navegador moderno.
2. Digite ou cole texto no campo, ou toque numa das 37 amostras para carregá-la.
3. Confira o total de pontos de código, a estimativa de grafemas e os itens individuais em formato `U+XXXX` (com mais dígitos para valores suplementares).
4. Use **Copiar análise** ou **Copiar texto** para copiar; **Texto vazio** e **Resetar** limpam o campo.

A interface se adapta a telas pequenas e oferece foco visível, rótulos acessíveis e uma região de status para anunciar ações. Os dados são processados somente no navegador: não há envio, armazenamento ou coleta.

## Limitações

- A ferramenta não determina se uma fonte está ausente, se houve falha de renderização ou se um quadrado/tofu representa um glifo ausente. A aparência pode variar por sistema, fonte, navegador e aplicativo.
- Não inclui banco de nomes Unicode. Como o navegador não fornece esses nomes por uma API local interoperável, a interface informa quando eles não estão disponíveis em vez de inventá-los.
- Os codepoints são listados individualmente; sequências combinadas (incluindo emoji com ZWJ ou seletores de variação) continuam no texto original, mas um glifo isolado pode não mostrar a sequência completa. Caracteres de formatação e marcas sem largura recebem indicação visual aproximada.
- A contagem de grafemas usa `Intl.Segmenter` quando houver suporte. Sem essa API, a contagem exibida é uma aproximação por pontos de código, não uma segmentação linguística completa.
- A renderização das amostras depende dos glifos disponíveis no dispositivo. A ferramenta é somente de diagnóstico e coleta: não instala nem altera fontes.

## Créditos

Criado com Toqi a pedido de Sonnie
