package com.example.tests;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.support.ui.Select;

import static org.junit.jupiter.api.Assertions.*;

public class PositiveTest extends BaseTest {

    @Test
    public void runPositiveScenario() throws InterruptedException {

        System.out.println("URL: " + driver.getCurrentUrl());
        System.out.println("Title: " + driver.getTitle());

        driver.findElement(By.id("firstName")).sendKeys("Varun");
        driver.findElement(By.id("lastName")).sendKeys("Varada");

        // Prevent duplicate email issue
        String uniqueEmail = "varun" + System.currentTimeMillis() + "@example.com";
        driver.findElement(By.id("email")).sendKeys(uniqueEmail);

        driver.findElement(By.id("phone")).sendKeys("+919876543210");
        driver.findElement(By.cssSelector("input[name='gender'][value='Male']")).click();

        Select country = new Select(driver.findElement(By.id("country")));
        country.selectByValue("IN");
        Thread.sleep(500);

        Select state = new Select(driver.findElement(By.id("state")));
        state.selectByVisibleText("Telangana");
        Thread.sleep(500);

        Select city = new Select(driver.findElement(By.id("city")));
        city.selectByVisibleText("Hyderabad");

        driver.findElement(By.id("password")).sendKeys("StrongP@ssw0rd");
        driver.findElement(By.id("confirmPassword")).sendKeys("StrongP@ssw0rd");

        driver.findElement(By.id("terms")).click();

        Thread.sleep(800); // allow client validation to enable submit
        driver.findElement(By.id("submitBtn")).click();

        Thread.sleep(1000);

        // Screenshot
        String path = takeScreenshot("success-state.png");
        assertNotNull(path);

        // Assert success message
        String msg = driver.findElement(By.id("formMessages")).getText().toLowerCase();
        assertTrue(msg.contains("registration successful") || msg.contains("profile"),
                "Expected success message on form");
    }
}
