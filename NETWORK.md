Network Analysis – Clean Anamnagar

1. Website URL
The website is tested using the Live Server extension.

2. URL Anatomy
- Protocol: HTTP
- Host: 127.0.0.1
- Port: 5500
- Path: /index.html

3. HTTP Request and Response
The browser sends an HTTP request to load the website files.
The server responds with HTML, CSS, JavaScript and JSON files.

4. Static Website
Clean Anamnagar is a static website because it uses HTML, CSS, JavaScript and JSON files without a backend server.

5. Dynamic Features
JavaScript provides dynamic features such as search, filtering, sorting and adding new records.

6. DNS
The website is tested locally using the localhost IP address 127.0.0.1.

7. Network Tab Screenshot
The screenshot below shows the HTTP request details and response headers of the data.json file using Chrome Developer Tools.

Screenshot: images/network-headers.png

8. HTTP Caching

The first request for data.json returned status code 200 OK.

After refreshing the page, the second request also returned 200 OK.

This means the server sent a successful response again. A 304 Not Modified response was not received during this test.

9. DNS Lookup

The nslookup command was used to check the DNS information of google.com.

Command:`nslookup google.com`

The command displayed the DNS server and IP address information.

Screenshot: images/dns-lookup.png