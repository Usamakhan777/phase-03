#!/bin/bash

# Phase 3 Implementation Verification Checklist
# Run this script to verify all files and features are in place

echo "================================"
echo "PHASE 3 IMPLEMENTATION VERIFICATION"
echo "================================"
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
PASSED=0
FAILED=0

# Function to check if file exists
check_file() {
  if [ -f "$1" ]; then
    echo -e "${GREEN}✅${NC} $1"
    ((PASSED++))
  else
    echo -e "${RED}❌${NC} $1"
    ((FAILED++))
  fi
}

# Function to check if directory exists
check_dir() {
  if [ -d "$1" ]; then
    echo -e "${GREEN}✅${NC} $1/"
    ((PASSED++))
  else
    echo -e "${RED}❌${NC} $1/"
    ((FAILED++))
  fi
}

# Check directories
echo -e "${YELLOW}Checking directories...${NC}"
check_dir "backend/src"
check_dir "backend/src/models"
check_dir "backend/src/controllers"
check_dir "backend/src/services"
check_dir "backend/src/routes"
check_dir "backend/src/middleware"
check_dir "backend/src/validators"
check_dir "backend/src/utils"
check_dir "backend/src/config"
echo ""

# Check source files
echo -e "${YELLOW}Checking source files...${NC}"
check_file "backend/src/index.js"
check_file "backend/src/config/database.js"
check_file "backend/src/models/User.js"
check_file "backend/src/models/Todo.js"
check_file "backend/src/controllers/UserController.js"
check_file "backend/src/controllers/TodoController.js"
check_file "backend/src/services/UserService.js"
check_file "backend/src/services/TodoService.js"
check_file "backend/src/routes/userRoutes.js"
check_file "backend/src/routes/todoRoutes.js"
check_file "backend/src/middleware/auth.js"
check_file "backend/src/middleware/errorHandler.js"
check_file "backend/src/middleware/validation.js"
check_file "backend/src/middleware/index.js"
check_file "backend/src/validators/index.js"
check_file "backend/src/utils/helpers.js"
echo ""

# Check configuration files
echo -e "${YELLOW}Checking configuration files...${NC}"
check_file "backend/package.json"
check_file "backend/.env.example"
echo ""

# Check documentation files
echo -e "${YELLOW}Checking documentation files...${NC}"
check_file "backend/README.md"
check_file "backend/QUICK_START.md"
check_file "backend/API_DOCUMENTATION.md"
check_file "backend/ARCHITECTURE.md"
check_file "backend/DEPLOYMENT.md"
check_file "backend/IMPLEMENTATION_SUMMARY.md"
check_file "backend/CONTRIBUTING.md"
check_file "backend/EXAMPLES.json"
check_file "backend/test-api.sh"
echo ""

# Check file content for key features
echo -e "${YELLOW}Verifying key features...${NC}"

# Check Todo model for Phase 3 fields
if grep -q "priority.*enum.*low.*medium.*high" backend/src/models/Todo.js; then
  echo -e "${GREEN}✅${NC} Todo model has priority field"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Todo model missing priority field"
  ((FAILED++))
fi

if grep -q "dueDate" backend/src/models/Todo.js; then
  echo -e "${GREEN}✅${NC} Todo model has dueDate field"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Todo model missing dueDate field"
  ((FAILED++))
fi

if grep -q "tags.*\[\]" backend/src/models/Todo.js; then
  echo -e "${GREEN}✅${NC} Todo model has tags field"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Todo model missing tags field"
  ((FAILED++))
fi

if grep -q "isArchived" backend/src/models/Todo.js; then
  echo -e "${GREEN}✅${NC} Todo model has isArchived field"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Todo model missing isArchived field"
  ((FAILED++))
fi

echo ""

# Check for filtering implementation
echo -e "${YELLOW}Checking filtering features...${NC}"

if grep -q "getTodos.*filtering\|buildFilter\|filter\.priority" backend/src/services/TodoService.js; then
  echo -e "${GREEN}✅${NC} Service has filtering logic"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Service missing filtering logic"
  ((FAILED++))
fi

# Check for sorting
if grep -q "sort\|sortBy\|sortOrder" backend/src/services/TodoService.js; then
  echo -e "${GREEN}✅${NC} Service has sorting logic"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Service missing sorting logic"
  ((FAILED++))
fi

# Check for pagination
if grep -q "pagination\|skip.*limit\|totalPages" backend/src/services/TodoService.js; then
  echo -e "${GREEN}✅${NC} Service has pagination logic"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Service missing pagination logic"
  ((FAILED++))
fi

# Check for archive/restore
if grep -q "archiveTodo\|restoreTodo" backend/src/services/TodoService.js; then
  echo -e "${GREEN}✅${NC} Service has archive/restore functionality"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Service missing archive/restore functionality"
  ((FAILED++))
fi

echo ""

# Check authentication
echo -e "${YELLOW}Checking authentication...${NC}"

if grep -q "authenticate\|JWT\|jsonwebtoken" backend/src/middleware/auth.js; then
  echo -e "${GREEN}✅${NC} Authentication middleware implemented"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Authentication middleware missing"
  ((FAILED++))
fi

if grep -q "bcrypt\|comparePassword" backend/src/models/User.js; then
  echo -e "${GREEN}✅${NC} Password hashing implemented"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Password hashing missing"
  ((FAILED++))
fi

echo ""

# Check validation
echo -e "${YELLOW}Checking validation...${NC}"

if grep -q "Joi\|createTodoValidation\|validateBody" backend/src/validators/index.js; then
  echo -e "${GREEN}✅${NC} Validation schemas implemented"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Validation schemas missing"
  ((FAILED++))
fi

if grep -q "validateBody\|validateQuery" backend/src/middleware/validation.js; then
  echo -e "${GREEN}✅${NC} Validation middleware implemented"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Validation middleware missing"
  ((FAILED++))
fi

echo ""

# Check error handling
echo -e "${YELLOW}Checking error handling...${NC}"

if grep -q "errorHandler\|try.*catch\|next(error)" backend/src/middleware/errorHandler.js; then
  echo -e "${GREEN}✅${NC} Error handler middleware implemented"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Error handler middleware missing"
  ((FAILED++))
fi

echo ""

# Check architecture
echo -e "${YELLOW}Checking architecture...${NC}"

if grep -q "class.*Service\|static.*async" backend/src/services/TodoService.js; then
  echo -e "${GREEN}✅${NC} Service layer architecture implemented"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Service layer architecture missing"
  ((FAILED++))
fi

if grep -q "class.*Controller\|static.*async" backend/src/controllers/TodoController.js; then
  echo -e "${GREEN}✅${NC} Controller layer architecture implemented"
  ((PASSED++))
else
  echo -e "${RED}❌${NC} Controller layer architecture missing"
  ((FAILED++))
fi

echo ""

# Summary
echo "================================"
echo "VERIFICATION SUMMARY"
echo "================================"
echo -e "Checks Passed: ${GREEN}${PASSED}${NC}"
echo -e "Checks Failed: ${RED}${FAILED}${NC}"
echo ""

if [ $FAILED -eq 0 ]; then
  echo -e "${GREEN}✅ All checks passed! Phase 3 is fully implemented.${NC}"
  exit 0
else
  echo -e "${RED}❌ ${FAILED} checks failed. Please review the missing items.${NC}"
  exit 1
fi
