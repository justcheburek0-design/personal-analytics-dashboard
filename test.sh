#!/bin/bash

# Test script for Analytics Dashboard

echo "🧪 Testing Analytics Dashboard..."

BASE_URL="http://64.188.65.145:3010"

# Test 1: Health check
echo "1️⃣ Testing health endpoint..."
if curl -s "$BASE_URL/api/health" | grep -q "healthy"; then
    echo "✅ Health check passed"
else
    echo "❌ Health check failed"
    exit 1
fi

# Test 2: Overview
echo "2️⃣ Testing overview endpoint..."
if curl -s "$BASE_URL/api/overview" | grep -q "current_time"; then
    echo "✅ Overview passed"
else
    echo "❌ Overview failed"
    exit 1
fi

# Test 3: Projects stats
echo "3️⃣ Testing projects stats endpoint..."
if curl -s "$BASE_URL/api/projects/stats" | grep -q "total"; then
    echo "✅ Projects stats passed"
else
    echo "❌ Projects stats failed"
    exit 1
fi

# Test 4: Comparison
echo "4️⃣ Testing comparison endpoint..."
if curl -s "$BASE_URL/api/comparison" | grep -q "period1"; then
    echo "✅ Comparison passed"
else
    echo "❌ Comparison failed"
    exit 1
fi

# Test 5: Main page
echo "5️⃣ Testing main page..."
if curl -s "$BASE_URL/" | grep -q "Personal Analytics Dashboard"; then
    echo "✅ Main page passed"
else
    echo "❌ Main page failed"
    exit 1
fi

# Test 6: Detailed page
echo "6️⃣ Testing detailed page..."
if curl -s "$BASE_URL/detailed.html" | grep -q "Детальная статистика"; then
    echo "✅ Detailed page passed"
else
    echo "❌ Detailed page failed"
    exit 1
fi

echo ""
echo "🎉 All tests passed!"
echo "✅ 6/6 tests successful"
