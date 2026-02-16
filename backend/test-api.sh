#!/bin/bash

# PHASE 3 Backend - API Testing Script
# This script contains example curl commands for testing all endpoints

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
API_BASE_URL="http://localhost:5000/api"
TOKEN=""

echo -e "${BLUE}=== PHASE 3 Todo Backend - API Testing ===${NC}\n"

# 1. Check server health
echo -e "${YELLOW}1. Checking server health...${NC}"
curl -s "$API_BASE_URL/health" | jq . || echo "Server not running"
echo ""

# 2. Signup
echo -e "${YELLOW}2. Signing up new user...${NC}"
SIGNUP_RESPONSE=$(curl -s -X POST "$API_BASE_URL/users/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "Password123",
    "firstName": "Test",
    "lastName": "User"
  }')

echo "$SIGNUP_RESPONSE" | jq .
TOKEN=$(echo "$SIGNUP_RESPONSE" | jq -r '.data.token')
echo -e "${GREEN}Token: $TOKEN${NC}\n"

# 3. Get current user
echo -e "${YELLOW}3. Getting current user...${NC}"
curl -s "$API_BASE_URL/users/me" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo ""

# 4. Create todos
echo -e "${YELLOW}4. Creating todos...${NC}"

# High priority todo
TODO1=$(curl -s -X POST "$API_BASE_URL/todos" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete Phase 3 implementation",
    "description": "Implement filtering, sorting, and pagination",
    "priority": "high",
    "dueDate": "2024-02-28T23:59:59Z",
    "tags": ["backend", "urgent"]
  }')

echo "Todo 1 (High Priority):"
echo "$TODO1" | jq '.data.todo'
TODO_ID_1=$(echo "$TODO1" | jq -r '.data.todo._id')
echo ""

# Medium priority todo
TODO2=$(curl -s -X POST "$API_BASE_URL/todos" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write documentation",
    "description": "Create API docs and examples",
    "priority": "medium",
    "dueDate": "2024-02-25T23:59:59Z",
    "tags": ["documentation"]
  }')

echo "Todo 2 (Medium Priority):"
echo "$TODO2" | jq '.data.todo'
TODO_ID_2=$(echo "$TODO2" | jq -r '.data.todo._id')
echo ""

# Low priority todo
TODO3=$(curl -s -X POST "$API_BASE_URL/todos" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Review code",
    "description": "Code review and refactoring",
    "priority": "low",
    "dueDate": "2024-03-15T23:59:59Z",
    "tags": ["review"]
  }')

echo "Todo 3 (Low Priority):"
echo "$TODO3" | jq '.data.todo'
TODO_ID_3=$(echo "$TODO3" | jq -r '.data.todo._id')
echo ""

# 5. Get all todos
echo -e "${YELLOW}5. Getting all todos...${NC}"
curl -s "$API_BASE_URL/todos?page=1&limit=10" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo ""

# 6. Filter by priority
echo -e "${YELLOW}6. Filtering by priority (high)...${NC}"
curl -s "$API_BASE_URL/todos?priority=high" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.todos[] | {title, priority}'
echo ""

# 7. Filter by completion status
echo -e "${YELLOW}7. Getting pending todos...${NC}"
curl -s "$API_BASE_URL/todos?completed=false" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.todos[] | {title, completed}'
echo ""

# 8. Sort by due date
echo -e "${YELLOW}8. Sorting by due date (ascending)...${NC}"
curl -s "$API_BASE_URL/todos?sortBy=dueDate&sortOrder=asc" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.todos[] | {title, dueDate}'
echo ""

# 9. Filter by tags
echo -e "${YELLOW}9. Filtering by tags (backend)...${NC}"
curl -s "$API_BASE_URL/todos?tags=backend" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.todos[] | {title, tags}'
echo ""

# 10. Text search
echo -e "${YELLOW}10. Searching for 'Phase'...${NC}"
curl -s "$API_BASE_URL/todos?search=Phase" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.todos[] | {title, description}'
echo ""

# 11. Update todo
echo -e "${YELLOW}11. Updating todo (mark as completed)...${NC}"
curl -s -X PUT "$API_BASE_URL/todos/$TODO_ID_1" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "completed": true,
    "priority": "low"
  }' | jq '.data.todo | {title, completed, priority}'
echo ""

# 12. Get single todo
echo -e "${YELLOW}12. Getting single todo...${NC}"
curl -s "$API_BASE_URL/todos/$TODO_ID_1" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.todo'
echo ""

# 13. Archive todo
echo -e "${YELLOW}13. Archiving todo...${NC}"
curl -s -X PATCH "$API_BASE_URL/todos/$TODO_ID_2/archive" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.todo | {title, isArchived}'
echo ""

# 14. Get archived todos
echo -e "${YELLOW}14. Getting archived todos...${NC}"
curl -s "$API_BASE_URL/todos/archived" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.todos[] | {title, isArchived}'
echo ""

# 15. Restore archived todo
echo -e "${YELLOW}15. Restoring archived todo...${NC}"
curl -s -X PATCH "$API_BASE_URL/todos/$TODO_ID_2/restore" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.todo | {title, isArchived}'
echo ""

# 16. Pagination example
echo -e "${YELLOW}16. Testing pagination (limit=2)...${NC}"
curl -s "$API_BASE_URL/todos?page=1&limit=2" \
  -H "Authorization: Bearer $TOKEN" | jq '.data | {todos: (.todos | length), pagination}'
echo ""

# 17. Complex filter (multiple conditions)
echo -e "${YELLOW}17. Complex filter (pending + medium priority + sorted by date)...${NC}"
curl -s "$API_BASE_URL/todos?completed=false&priority=medium&sortBy=dueDate&sortOrder=desc" \
  -H "Authorization: Bearer $TOKEN" | jq '.data.todos[] | {title, completed, priority, dueDate}'
echo ""

# 18. Delete permanently
echo -e "${YELLOW}18. Deleting todo permanently...${NC}"
curl -s -X DELETE "$API_BASE_URL/todos/$TODO_ID_3" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo ""

echo -e "${GREEN}=== Testing Complete ===${NC}"
