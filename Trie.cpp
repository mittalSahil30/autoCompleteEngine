#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
#include <algorithm>
using namespace std;

struct TrieNode {
   TrieNode* children[26];
   bool isEnd;
   int frequency;
   std::vector<std::string> topSuggestions;

   TrieNode() {
      isEnd=false;
      frequency=0;
      for(int i=0; i < 26; i++) children[i]=NULL;
   }
};

class Trie {
public:
   TrieNode *root;
   std::unordered_map<std::string, int> freq;

   Trie() {
      root = new TrieNode();
   }

   void insert(std::string word) {
      TrieNode* node = root;

      for(char c: word) {
         int index = c-'a';

         if(node->children[index] == NULL) {
            node->children[index] = new TrieNode();
         }

         node = node->children[index];

         if(std::find(node->topSuggestions.begin(), node->topSuggestions.end(), word) == node->topSuggestions.end()) {
            node->topSuggestions.push_back(word);
         }

         sort(node->topSuggestions.begin(), node->topSuggestions.end(), [this](const std::string &a, const std::string &b) {
               if(freq[a] == freq[b]) {
               return a < b;
            }
            return freq[a] > freq[b];
         });

         
      }
      node->isEnd = true;
      freq[word]++;
      node->frequency = freq[word];
   }

   std::vector<std::string> getSuggestions(std::string prefix) {
      TrieNode* node = root;

      for(char c: prefix) {
         int index = c-'a';

         if(node->children[index] == NULL) {
            return {};
         }
         node = node->children[index];
      }
      return node->topSuggestions;
   }

   void updateRankings(std::string word) {
      freq[word]++;
      TrieNode* node = root;
      for(char c: word) {
         int index = c-'a';
         node = node->children[index];

         if (std::find(node->topSuggestions.begin(), node->topSuggestions.end(), word) == node->topSuggestions.end())
         {
            node->topSuggestions.push_back(word);
         }

         sort(node->topSuggestions.begin(), node->topSuggestions.end(), [this](const std::string &a, const std::string &b) {
                  if(freq[a] == freq[b]) {
                     return a < b;
                  }
                  return freq[a] > freq[b]; 
               }
         );

         if (node->topSuggestions.size() > 5)
         {
            node->topSuggestions.pop_back();
         }
      }
   }
};

int main() {

   Trie trie;
   trie.insert("apple");
   trie.insert("app");
   trie.insert("application");
   trie.insert("apply");
   trie.insert("april");
   trie.insert("banana");
   trie.insert("bat");
   trie.insert("ball");

   while(true) {
      std::string command, word;
      std:: cin>> command >> word;

      if(command == "SEARCH") {
         std::vector<std::string> suggestions = trie.getSuggestions(word);
         for(std::string r: suggestions) {
            cout << r << " ";
         }
         cout << "#" << endl;
      } else if (command == "CLICK") {
         trie.updateRankings(word);
      } else if (command == "EXIT") {
         break;
      }
   }
   return 0;
}