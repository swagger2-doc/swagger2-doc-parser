const { getApiDoc } = require("../lib/api-get");

function  main() {
    getApiDoc('http://dev-api-auth.yhcsys.com/v2/api-docs',  './api-doc.json')
}

main()
