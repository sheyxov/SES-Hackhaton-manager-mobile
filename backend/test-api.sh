#!/usr/bin/env bash

# MongoDB Atlas Mongoose API Examples
# These are example curl commands to test your backend

BASE_URL="http://localhost:3000"

echo "🚀 Testing Hackathon Manager API"
echo "================================\n"

# 1. Health Check
echo "1. Health Check"
curl -X GET "$BASE_URL/health" | jq .
echo "\n"

# 2. Get All Hackathons
echo "2. Get All Hackathons"
curl -X GET "$BASE_URL/api/hackathons" | jq .
echo "\n"

# 3. Get All Users
echo "3. Get All Teams"
curl -X GET "$BASE_URL/api/teams" | jq .
echo "\n"

# 4. Get All Startups
echo "4. Get All Startups"
curl -X GET "$BASE_URL/api/startups" | jq .
echo "\n"

# 5. Get All IT Hubs
echo "5. Get All IT Hubs"
curl -X GET "$BASE_URL/api/it-hubs" | jq .
echo "\n"

echo "✅ API tests completed!"
