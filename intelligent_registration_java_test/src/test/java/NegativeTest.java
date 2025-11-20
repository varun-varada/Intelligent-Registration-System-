package com.example.tests;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import static org.junit.jupiter.api.Assertions.*;

public class NegativeTest extends BaseTest {

    @Test
    public void runNegativeScenario() throws InterruptedException {
        System.out.println("URL: " + driver.getCurrentUrl());
        System.out.println("Title: " + driver.getTitle());

        // Fill some fields but skip last name
        driver.findElement(By.id("firstName")).sendKeys("Varun");
        driver.findElement(By.id("email")).sendKeys("varun@example.com");
        driver.findElement(By.id("phone")).sendKeys("+919876543210");
        driver.findElement(By.cssSelector("input[name='gender']")).click();

        // select country to trigger dropdown population (select by visible text)
        driver.findElement(By.id("country")).sendKeys("India");

        // Attempt to click submit (should remain disabled) - we'll capture the validation state
        driver.findElement(By.id("submitBtn")).click();
        Thread.sleep(700);

        // capture screenshot
        String path = takeScreenshot("error-state.png");
        assertNotNull(path);
        // assert that lastName has an error message
        String lastNameErr = driver.findElement(By.id("err-lastName")).getText();
        assertTrue(lastNameErr != null && !lastNameErr.isBlank(), "Expected last name error");
    }
}
