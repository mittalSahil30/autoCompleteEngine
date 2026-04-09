#define ASIO_STANDALONE

#include <cstring>
#include "crow.h"

#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
#include <algorithm>
using namespace std;

struct TrieNode
{
   TrieNode *children[26];
   bool isEnd;
   int frequency;
   std::vector<std::string> topSuggestions;

   TrieNode()
   {
      isEnd = false;
      frequency = 0;
      for (int i = 0; i < 26; i++)
         children[i] = NULL;
   }
};

class Trie
{
public:
   TrieNode *root;
   std::unordered_map<std::string, int> freq;

   Trie()
   {
      root = new TrieNode();
   }

   void insert(std::string word)
   {
      TrieNode *node = root;

      for (char c : word)
      {
         int index = c - 'a';

         if (node->children[index] == NULL)
         {
            node->children[index] = new TrieNode();
         }

         node = node->children[index];

         if (std::find(node->topSuggestions.begin(), node->topSuggestions.end(), word) == node->topSuggestions.end())
         {
            node->topSuggestions.push_back(word);
         }

         sort(node->topSuggestions.begin(), node->topSuggestions.end(), [this](const std::string &a, const std::string &b)
              {
               if(freq[a] == freq[b]) {
               return a < b;
            }
            return freq[a] > freq[b]; });
      }
      node->isEnd = true;
      freq[word]++;
      node->frequency = freq[word];
   }

   std::vector<std::string> getSuggestions(std::string prefix)
   {
      TrieNode *node = root;

      for (char c : prefix)
      {
         int index = c - 'a';

         if (node->children[index] == NULL)
         {
            return {};
         }
         node = node->children[index];
      }
      return node->topSuggestions;
   }

   void updateRankings(std::string word)
   {
      freq[word]++;
      TrieNode *node = root;
      for (char c : word)
      {
         int index = c - 'a';
         node = node->children[index];

         if (std::find(node->topSuggestions.begin(), node->topSuggestions.end(), word) == node->topSuggestions.end())
         {
            node->topSuggestions.push_back(word);
         }

         sort(node->topSuggestions.begin(), node->topSuggestions.end(), [this](const std::string &a, const std::string &b)
              {
                  if(freq[a] == freq[b]) {
                     return a < b;
                  }
                  return freq[a] > freq[b]; });

         if (node->topSuggestions.size() > 5)
         {
            node->topSuggestions.pop_back();
         }
      }
   }
};

int main()
{
   crow::SimpleApp app;

   CROW_ROUTE(app, "/")([]() { 
      return "C++ Server Running 🚀"; 
   });

   CROW_ROUTE(app, "/search") ([&](const crow::request&req) {
      auto query = req.url_params.get("query");
      if (!query)
      {
         return crow::response(400, "Missing 'query' parameter");
      }

      Trie trie;
      trie.insert("hello");
      trie.insert("hi");
      trie.insert("hey");
      trie.insert("hola");
      trie.insert("hallo");
      trie.insert("helloo");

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

