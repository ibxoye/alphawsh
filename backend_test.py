#!/usr/bin/env python3
"""
Alpha Wash Backend API Testing Suite
Tests waitlist and contact form endpoints
"""

import requests
import json
import time
from datetime import datetime

# Backend URL from environment
BACKEND_URL = "https://clean-alpha.preview.emergentagent.com/api"

def test_waitlist_api():
    """Test the waitlist API endpoints"""
    print("=" * 60)
    print("TESTING WAITLIST API")
    print("=" * 60)
    
    # Test data
    valid_user = {
        "name": "Sarah Johnson",
        "email": "sarah.johnson@example.com"
    }
    
    duplicate_user = {
        "name": "Sarah Johnson Duplicate",
        "email": "sarah.johnson@example.com"  # Same email
    }
    
    invalid_email_user = {
        "name": "John Doe",
        "email": "invalid-email-format"
    }
    
    missing_fields_user = {
        "name": "Jane Smith"
        # Missing email field
    }
    
    # Test 1: Valid waitlist signup
    print("\n1. Testing valid waitlist signup...")
    try:
        response = requests.post(f"{BACKEND_URL}/waitlist", json=valid_user, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("success") and "Successfully joined" in data.get("message", ""):
                print("✅ Valid waitlist signup: PASSED")
                valid_signup_success = True
            else:
                print("❌ Valid waitlist signup: FAILED - Unexpected response format")
                valid_signup_success = False
        else:
            print(f"❌ Valid waitlist signup: FAILED - Status {response.status_code}")
            valid_signup_success = False
    except Exception as e:
        print(f"❌ Valid waitlist signup: ERROR - {e}")
        valid_signup_success = False
    
    # Test 2: Duplicate email (should fail)
    print("\n2. Testing duplicate email signup...")
    try:
        response = requests.post(f"{BACKEND_URL}/waitlist", json=duplicate_user, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 400:
            data = response.json()
            if "already on our waitlist" in data.get("detail", "").lower():
                print("✅ Duplicate email handling: PASSED")
                duplicate_handling_success = True
            else:
                print("❌ Duplicate email handling: FAILED - Wrong error message")
                duplicate_handling_success = False
        else:
            print(f"❌ Duplicate email handling: FAILED - Expected 400, got {response.status_code}")
            duplicate_handling_success = False
    except Exception as e:
        print(f"❌ Duplicate email handling: ERROR - {e}")
        duplicate_handling_success = False
    
    # Test 3: Invalid email format
    print("\n3. Testing invalid email format...")
    try:
        response = requests.post(f"{BACKEND_URL}/waitlist", json=invalid_email_user, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 422:  # FastAPI validation error
            print("✅ Invalid email validation: PASSED")
            email_validation_success = True
        else:
            print(f"❌ Invalid email validation: FAILED - Expected 422, got {response.status_code}")
            email_validation_success = False
    except Exception as e:
        print(f"❌ Invalid email validation: ERROR - {e}")
        email_validation_success = False
    
    # Test 4: Missing required fields
    print("\n4. Testing missing required fields...")
    try:
        response = requests.post(f"{BACKEND_URL}/waitlist", json=missing_fields_user, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 422:  # FastAPI validation error
            print("✅ Missing fields validation: PASSED")
            missing_fields_success = True
        else:
            print(f"❌ Missing fields validation: FAILED - Expected 422, got {response.status_code}")
            missing_fields_success = False
    except Exception as e:
        print(f"❌ Missing fields validation: ERROR - {e}")
        missing_fields_success = False
    
    # Test 5: Retrieve waitlist entries (optional verification)
    print("\n5. Testing waitlist retrieval...")
    try:
        response = requests.get(f"{BACKEND_URL}/waitlist", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("success") and "data" in data:
                entries_count = data.get("count", 0)
                print(f"✅ Waitlist retrieval: PASSED - Found {entries_count} entries")
                retrieval_success = True
            else:
                print("❌ Waitlist retrieval: FAILED - Unexpected response format")
                retrieval_success = False
        else:
            print(f"❌ Waitlist retrieval: FAILED - Status {response.status_code}")
            retrieval_success = False
    except Exception as e:
        print(f"❌ Waitlist retrieval: ERROR - {e}")
        retrieval_success = False
    
    return {
        "valid_signup": valid_signup_success,
        "duplicate_handling": duplicate_handling_success,
        "email_validation": email_validation_success,
        "missing_fields": missing_fields_success,
        "retrieval": retrieval_success
    }


def test_contact_api():
    """Test the contact form API endpoints"""
    print("\n" + "=" * 60)
    print("TESTING CONTACT FORM API")
    print("=" * 60)
    
    # Test data
    valid_contact = {
        "name": "Michael Chen",
        "email": "michael.chen@example.com",
        "subject": "Inquiry about Alpha Wash Services",
        "message": "I'm interested in learning more about your laundry services. Could you provide more details about pricing and availability in my area?"
    }
    
    missing_subject = {
        "name": "Lisa Wong",
        "email": "lisa.wong@example.com",
        "message": "This is a test message without subject"
        # Missing subject field
    }
    
    invalid_email_contact = {
        "name": "Bob Smith",
        "email": "not-an-email",
        "subject": "Test Subject",
        "message": "Test message with invalid email"
    }
    
    empty_message = {
        "name": "Alice Brown",
        "email": "alice.brown@example.com",
        "subject": "Empty Message Test",
        "message": ""  # Empty message
    }
    
    # Test 1: Valid contact form submission
    print("\n1. Testing valid contact form submission...")
    try:
        response = requests.post(f"{BACKEND_URL}/contact", json=valid_contact, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("success") and "sent successfully" in data.get("message", "").lower():
                print("✅ Valid contact submission: PASSED")
                valid_contact_success = True
            else:
                print("❌ Valid contact submission: FAILED - Unexpected response format")
                valid_contact_success = False
        else:
            print(f"❌ Valid contact submission: FAILED - Status {response.status_code}")
            valid_contact_success = False
    except Exception as e:
        print(f"❌ Valid contact submission: ERROR - {e}")
        valid_contact_success = False
    
    # Test 2: Missing required fields
    print("\n2. Testing missing required fields...")
    try:
        response = requests.post(f"{BACKEND_URL}/contact", json=missing_subject, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 422:  # FastAPI validation error
            print("✅ Missing fields validation: PASSED")
            missing_fields_contact_success = True
        else:
            print(f"❌ Missing fields validation: FAILED - Expected 422, got {response.status_code}")
            missing_fields_contact_success = False
    except Exception as e:
        print(f"❌ Missing fields validation: ERROR - {e}")
        missing_fields_contact_success = False
    
    # Test 3: Invalid email format
    print("\n3. Testing invalid email format...")
    try:
        response = requests.post(f"{BACKEND_URL}/contact", json=invalid_email_contact, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 422:  # FastAPI validation error
            print("✅ Invalid email validation: PASSED")
            email_validation_contact_success = True
        else:
            print(f"❌ Invalid email validation: FAILED - Expected 422, got {response.status_code}")
            email_validation_contact_success = False
    except Exception as e:
        print(f"❌ Invalid email validation: ERROR - {e}")
        email_validation_contact_success = False
    
    # Test 4: Empty message field
    print("\n4. Testing empty message field...")
    try:
        response = requests.post(f"{BACKEND_URL}/contact", json=empty_message, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 422:  # FastAPI validation error
            print("✅ Empty message validation: PASSED")
            empty_message_success = True
        else:
            print(f"❌ Empty message validation: FAILED - Expected 422, got {response.status_code}")
            empty_message_success = False
    except Exception as e:
        print(f"❌ Empty message validation: ERROR - {e}")
        empty_message_success = False
    
    # Test 5: Retrieve contact messages (optional verification)
    print("\n5. Testing contact messages retrieval...")
    try:
        response = requests.get(f"{BACKEND_URL}/contact", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("success") and "data" in data:
                messages_count = data.get("count", 0)
                print(f"✅ Contact messages retrieval: PASSED - Found {messages_count} messages")
                contact_retrieval_success = True
            else:
                print("❌ Contact messages retrieval: FAILED - Unexpected response format")
                contact_retrieval_success = False
        else:
            print(f"❌ Contact messages retrieval: FAILED - Status {response.status_code}")
            contact_retrieval_success = False
    except Exception as e:
        print(f"❌ Contact messages retrieval: ERROR - {e}")
        contact_retrieval_success = False
    
    return {
        "valid_submission": valid_contact_success,
        "missing_fields": missing_fields_contact_success,
        "email_validation": email_validation_contact_success,
        "empty_message": empty_message_success,
        "retrieval": contact_retrieval_success
    }


def main():
    """Run all backend API tests"""
    print("Alpha Wash Backend API Testing Suite")
    print(f"Testing against: {BACKEND_URL}")
    print(f"Test started at: {datetime.now()}")
    
    # Test waitlist API
    waitlist_results = test_waitlist_api()
    
    # Test contact API
    contact_results = test_contact_api()
    
    # Summary
    print("\n" + "=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    
    print("\nWaitlist API Results:")
    for test_name, result in waitlist_results.items():
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"  {test_name}: {status}")
    
    print("\nContact API Results:")
    for test_name, result in contact_results.items():
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"  {test_name}: {status}")
    
    # Overall status
    waitlist_success = all(waitlist_results.values())
    contact_success = all(contact_results.values())
    
    print(f"\nOverall Waitlist API: {'✅ WORKING' if waitlist_success else '❌ ISSUES FOUND'}")
    print(f"Overall Contact API: {'✅ WORKING' if contact_success else '❌ ISSUES FOUND'}")
    
    return {
        "waitlist_working": waitlist_success,
        "contact_working": contact_success,
        "waitlist_details": waitlist_results,
        "contact_details": contact_results
    }


if __name__ == "__main__":
    results = main()