import java.util.Scanner;
public class PasswordStrengthChecker {
public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    System.out.println("Enter your password:");
    String password = sc.nextLine();
    int length = password.length();
    System.out.println("Password length: " + length);
    import java.util.Scanner;

public class PasswordStrengthChecker {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.println("Enter your password:");

        String password = sc.nextLine();

        int length = password.length();

        System.out.println("Password length: " + length);

        sc.close();
    }
}


