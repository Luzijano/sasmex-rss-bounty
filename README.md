# $5 USD Reward: RSS mexicano para SASMEX

Recompensa publica de **$5 USD** para quien encuentre un feed mexicano RSS, Atom, CAP XML o endpoint equivalente relacionado con SASMEX, CIRES o alertas sismicas mexicanas.

Sitio base: https://rss.sasmex.net/

## Recompensa

- Monto: **$5 USD** por fuente nueva, valida y verificable.
- Pago por transferencia bancaria mexicana / SPEI.
- Solo personas con cuenta bancaria en Mexico.
- No publiques CLABE, banco, telefono ni datos personales. El pago se coordina en privado despues de aceptar la fuente.

## Rutas conocidas

Estas rutas ya existen y no cuentan como hallazgo nuevo:

- https://rss.sasmex.net/api/v1/alerts/latest/
- https://rss.sasmex.net/api/v1/alerts/latest/cap/

Nota: el feed CAP anuncia `https://rss.sasmex.net/sasmex.xml` como self, pero esa ruta responde 404 actualmente. Eso puede reportarse como bug, pero no cuenta como fuente nueva.

## Que cuenta

Una fuente valida debe cumplir:

- URL publica accesible sin login, token privado ni acceso no autorizado.
- Contenido parseable como RSS, Atom, CAP XML, JSON feed o formato equivalente util.
- Relacion clara con SASMEX, CIRES, alerta sismica mexicana o difusion publica de eventos sismicos mexicanos.
- No duplicada de una fuente ya aceptada.
- Evidencia verificable: status HTTP, content-type, ultima entrada visible y fecha.

## No cuenta

- Paginas HTML normales sin feed detectable.
- Capturas sin URL directa.
- Redes sociales sin feed publico verificable.
- Mirrors o parametros que devuelven el mismo contenido que otra fuente aceptada.
- Endpoints privados, filtrados, rate-limited de forma abusiva o conseguidos sin autorizacion.

## Como entregar

Abre un issue con este formato:

```text
Nombre o alias:
Contacto privado:
URL directa del feed:
Tipo de fuente: RSS / Atom / CAP XML / JSON feed / otro
Relacion con SASMEX, CIRES o alerta sismica mexicana:
HTTP status:
Content-Type:
Ultima entrada visible:
Fecha/hora de la ultima entrada:
Notas tecnicas:
```

## Texto corto para compartir

Busco un feed mexicano publico RSS/Atom/CAP relacionado con SASMEX, CIRES o alertas sismicas mexicanas para ampliar https://rss.sasmex.net/.

Pago **$5 USD** por fuente nueva, valida y verificable. Pago solo por transferencia mexicana/SPEI. No publiques datos bancarios; el pago se coordina en privado.

Entrega requerida: URL directa, tipo de feed, evidencia HTTP, ultima entrada visible y explicacion breve de por que sirve para SASMEX/alerta sismica mexicana.
