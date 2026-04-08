#define ASIO_STANDALONE

#include <cstring>
#include "crow.h"

int main()
{
   crow::SimpleApp app;

   CROW_ROUTE(app, "/")([]() { 
      return "C++ Server Running 🚀"; 
   });

   app.port(8080).multithreaded().run();
}