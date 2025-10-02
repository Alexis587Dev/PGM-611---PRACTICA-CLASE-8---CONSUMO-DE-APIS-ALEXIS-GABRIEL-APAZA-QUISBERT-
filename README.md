Enlace a la API: https://stephen-king-api.onrender.com/api/books
La api contiene libros de Stephen King.
¿Qué tipo de API es?
Es una API/REST que tiene los datos en formato .JSON. Su consumo fue mediante una consulta HTTP usando la librería axios, la cual fue de tipo GET, ya que es una url directa que no necesitaba declaración de parámetros en un header o cabecera, a comparación de las peticiones POST.
La comunicación es Cliente-Servidor de dos capas, donde el cliente sería el equipo con el proyecto en React de forma local, quien ejecuta la consulta al servidor, que seria la url de la API.
JSON de envío
En el JSON de envío se tiene la siguiente estructura:
-	Params con los parámetros
o	Q con el query
o	Type con el tipo de elemento que se va a llamar
Sin embargo, en este caso no es necesario, ya que se llamaron a todos los resultados de la api de forma instantánea.
JSON de respuesta
Para el JSON de respuesta se obtuvieron los siguientes parámetros en base a los resultados de la api y la interface que actúa de cosntructor:
-	Model:
o	Id con el id del libro (en base al orden en la api)
o	Year con el año de publicación
o	Title con el título del libro
o	Publisher con la empresa que realizó la publicación
o	ISBN con el código ISBN
o	Pages con la cantidad de páginas
Arquitectura
A grandes rasgos, se tiene estructurados de la siguiente forma:
-	Interfaces con los constructores para los objetos (en este caso para los resultados de la API).
-	Servicios con los llamados a la api, el tipo de consulta y el tipo de función que sería asíncrona.
-	Componentes con elementos HTML como tal que contienen la vista.

