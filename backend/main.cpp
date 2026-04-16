#define ASIO_STANDALONE

#include "crow.h"
#include <mysql.h>
#include <cstring>
#include "services/SearchEngine.h"
#include <iostream>
#include <vector>
#include <string>
#include <cstdlib>
unsigned int ssl_mode = 0;


using namespace std;

void hydrateTrie(Trie &trie) {
   MYSQL *conn = mysql_init(nullptr);

   unsigned int ssl_mode = SSL_MODE_DISABLED;
   mysql_options(conn, MYSQL_OPT_SSL_MODE, &ssl_mode);
   if (!(mysql_real_connect(conn, "localhost","root", "qw12!@qw12", "autocomplete_db", 3306, nullptr, 0)))
   {
      cerr << "MySQL connection error: " << mysql_error(conn) << endl;
      exit(1);
   }

   cout << "[System] Connected to MySQL database successfully." << endl;

   if(mysql_query(conn, "SELECT query, count FROM global_frequency")) {
      cerr << "MySQL query error: " << mysql_error(conn) << endl;
      mysql_close(conn);
      exit(1);
   }

   MYSQL_RES *result = mysql_store_result(conn);
   MYSQL_ROW row;

   int loadedCount = 0;
   while((row = mysql_fetch_row(result))) {
      string query = row[0];
      int frequency = atoi(row[1]);

      trie.insert(query, frequency);
      loadedCount++;
   }
   cout << "[System] Loaded " << loadedCount << " queries into trie." << endl;

   mysql_free_result(result);
   mysql_close(conn);
}

int main() {
   crow::SimpleApp app;
   Trie trie;

   hydrateTrie(trie);

   CROW_ROUTE(app, "/")([]() { 
      return "C++ Server Running 🚀"; 
   }); 

   CROW_ROUTE(app, "/search") ([&](const crow::request&req) {
      auto query = req.url_params.get("query");
      if (!query){
         return crow::response(400, "Missing 'query' parameter");
      }

      auto suggestions = trie.getSuggestions(query);

      std::string response_body = "Suggestions for '" + std::string(query) + "':\n";
      for (const auto& suggestion : suggestions)
      {
         response_body += suggestion + "\n";
      }
      return crow::response(response_body);
   });

   app.port(8080).multithreaded().run();
}

