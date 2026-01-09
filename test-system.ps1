Write-Host "========== PAYMENT GATEWAY SYSTEM CHECK ==========" -ForegroundColor Cyan
Write-Host ""

Write-Host "1. Checking all containers status..." -ForegroundColor Yellow
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
Write-Host ""

Write-Host "2. Testing Health Check Endpoint..." -ForegroundColor Yellow
try {
    $health = Invoke-WebRequest -Uri "http://localhost:8000/health" -UseBasicParsing
    $health.Content | ConvertFrom-Json | ConvertTo-Json | Write-Host
} catch {
    Write-Host "Health check failed: $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "3. Testing Test Merchant Endpoint..." -ForegroundColor Yellow
try {
    $merchant = Invoke-WebRequest -Uri "http://localhost:8000/api/v1/test/merchant" -UseBasicParsing
    $merchant.Content | ConvertFrom-Json | ConvertTo-Json | Write-Host
} catch {
    Write-Host "Test merchant fetch failed: $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "4. Creating a Test Order..." -ForegroundColor Yellow
try {
    $orderBody = @{
        amount = 50000
        currency = "INR"
        receipt = "test_001"
    } | ConvertTo-Json
    
    $orderHeaders = @{
        "X-Api-Key" = "key_test_abc123"
        "X-Api-Secret" = "secret_test_xyz789"
        "Content-Type" = "application/json"
    }
    
    $orderResponse = Invoke-WebRequest -Uri "http://localhost:8000/api/v1/orders" `
        -Method POST `
        -Headers $orderHeaders `
        -Body $orderBody `
        -UseBasicParsing
    
    $orderData = $orderResponse.Content | ConvertFrom-Json
    $orderData | ConvertTo-Json | Write-Host -ForegroundColor Green
    
    $orderId = $orderData.id
    Write-Host "Order ID: $orderId" -ForegroundColor Green
    Write-Host ""
    
    if ($orderId) {
        Write-Host "5. Processing UPI Payment..." -ForegroundColor Yellow
        $paymentBody = @{
            order_id = $orderId
            method = "upi"
            vpa = "user@paytm"
        } | ConvertTo-Json
        
        $paymentHeaders = @{
            "X-Api-Key" = "key_test_abc123"
            "X-Api-Secret" = "secret_test_xyz789"
            "Content-Type" = "application/json"
        }
        
        $paymentResponse = Invoke-WebRequest -Uri "http://localhost:8000/api/v1/payments" `
            -Method POST `
            -Headers $paymentHeaders `
            -Body $paymentBody `
            -UseBasicParsing
        
        $paymentData = $paymentResponse.Content | ConvertFrom-Json
        $paymentData | ConvertTo-Json | Write-Host -ForegroundColor Green
        
        $paymentId = $paymentData.id
        Write-Host "Payment ID: $paymentId" -ForegroundColor Green
        Write-Host ""
        
        Write-Host "6. Checking Dashboard & Checkout Access..." -ForegroundColor Yellow
        Write-Host "Dashboard: http://localhost:3000" -ForegroundColor Cyan
        Write-Host "Checkout: http://localhost:3001?order_id=$orderId" -ForegroundColor Cyan
        Write-Host ""
        
        if ($paymentId) {
            Write-Host "7. Waiting 3 seconds before checking payment status..." -ForegroundColor Yellow
            Start-Sleep -Seconds 3
            
            Write-Host "8. Checking Payment Status..." -ForegroundColor Yellow
            try {
                $statusHeaders = @{
                    "X-Api-Key" = "key_test_abc123"
                    "X-Api-Secret" = "secret_test_xyz789"
                }
                
                $statusResponse = Invoke-WebRequest -Uri "http://localhost:8000/api/v1/payments/$paymentId" `
                    -Headers $statusHeaders `
                    -UseBasicParsing
                
                $statusData = $statusResponse.Content | ConvertFrom-Json
                $statusData | ConvertTo-Json | Write-Host -ForegroundColor Green
                Write-Host "Payment Status: $($statusData.status)" -ForegroundColor Green
            } catch {
                Write-Host "Payment status check failed: $_" -ForegroundColor Red
            }
        }
    }
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
    if ($_.Exception.Response) {
        Write-Host "Response Status: $($_.Exception.Response.StatusCode)" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "========== CHECK COMPLETE ==========" -ForegroundColor Cyan
