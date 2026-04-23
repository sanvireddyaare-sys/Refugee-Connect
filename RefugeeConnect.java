import java.sql.*;
import java.util.*;

public class RefugeeConnect {
    static final String URL = "jdbc:oracle:thin:@localhost:1521/xe";
    static final String USER = "system";
    static final String PASS = "oracle";
    static Connection conn;

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            Class.forName("oracle.jdbc.driver.OracleDriver");
            conn = DriverManager.getConnection(URL, "system", "Spoorthy*14");

            int choice;
            do {
                System.out.println("\n======= RefugeeConnect Menu =======");
                System.out.println("1. Add Refugee");
                System.out.println("2. Add Volunteer");
                System.out.println("3. Add NGO");
                System.out.println("4. Assign Volunteer to NGO");
                System.out.println("5. Auto-Match Refugees & Volunteers");
                System.out.println("6. View Table");
                System.out.println("0. Exit");
                System.out.print("Enter choice: ");
                choice = sc.nextInt(); sc.nextLine();

                switch(choice) {
                    case 1 -> addRefugee(sc);
                    case 2 -> addVolunteer(sc);
                    case 3 -> addNGO(sc);
                    case 4 -> assignVolunteerToNGO(sc);
                    case 5 -> autoMatch();
                    case 6 -> viewTable(sc);
                    case 0 -> System.out.println("Exiting...");
                    default -> System.out.println("Invalid choice");
                }
            } while(choice != 0);

        } catch(Exception e) {
            e.printStackTrace();
        } finally {
            try { if(conn!=null) conn.close(); } catch(Exception ignored){}
            sc.close();
        }
    }

    // ------------------- ID Generators -------------------
  static String generateID(String table, String col, String prefix) throws SQLException {
    Statement st = conn.createStatement();
    ResultSet rs = st.executeQuery("SELECT MAX(" + col + ") FROM " + table);
    String maxID = null;
    if (rs.next()) maxID = rs.getString(1);

    if (maxID == null) return prefix + "001";

    // Remove the prefix safely, regardless of length
    String numPart = maxID.replace(prefix, "");
    int num = Integer.parseInt(numPart);
    num++;

    return String.format("%s%03d", prefix, num);
}


    // ------------------- ADD NGO -------------------
    static void addNGO(Scanner sc) throws SQLException {
        String nid = generateID("NGO", "nid", "N");
        System.out.print("NGO Name: "); String n_name = sc.nextLine();
        System.out.print("Address: "); String address = sc.nextLine();

        PreparedStatement ps = conn.prepareStatement("INSERT INTO NGO(nid,n_name,address) VALUES(?, ?, ?)");
        ps.setString(1, nid); ps.setString(2, n_name); ps.setString(3, address);
        ps.executeUpdate();
        System.out.println("✅ NGO added: " + nid);
    }

    // ------------------- ADD VOLUNTEER -------------------
    static void addVolunteer(Scanner sc) throws SQLException {
        String vid = generateID("volunteers", "vid", "V");
        System.out.print("Name: "); String v_name = sc.nextLine();
        System.out.print("DOB (DD-MM-YY): "); String v_dob = sc.nextLine();
        System.out.print("Gender (M/F): "); String v_gender = sc.nextLine();
        System.out.print("Status: "); String v_status = sc.nextLine();

        PreparedStatement ps = conn.prepareStatement(
            "INSERT INTO volunteers(vid,v_name,v_dob,v_gender,v_status) VALUES(?, ?, TO_DATE(?, 'DD-MM-YY'), ?, ?)");
        ps.setString(1, vid); ps.setString(2, v_name); ps.setString(3, v_dob);
        ps.setString(4, v_gender); ps.setString(5,v_status);
        ps.executeUpdate();

        // Contact info
        while(true){
            System.out.print("Add contact number? (Y/N): "); String ans = sc.nextLine();
            if(ans.equalsIgnoreCase("N")) break;
            System.out.print("Phone: "); String ph = sc.nextLine();
            PreparedStatement psContact = conn.prepareStatement("INSERT INTO volunteer_contact_info(vid,v_phno) VALUES(?, ?)");
            psContact.setString(1, vid); psContact.setString(2, ph);
            psContact.executeUpdate();
        }

        // Skills
        while(true){
            System.out.print("Add skill? (Y/N): "); String ans = sc.nextLine();
            if(ans.equalsIgnoreCase("N")) break;
            String vs_id = generateID("volunteer_skills","vs_id","VS");
            System.out.print("Service ID (S001..): "); String sid = sc.nextLine();
            System.out.print("Skill Name: "); String skill = sc.nextLine();
            PreparedStatement psSkill = conn.prepareStatement(
                "INSERT INTO volunteer_skills(vs_id,sid,vid,vskill) VALUES(?, ?, ?, ?)");
            psSkill.setString(1, vs_id); psSkill.setString(2, sid); psSkill.setString(3, vid); psSkill.setString(4, skill);
            psSkill.executeUpdate();
        }

        System.out.println("✅ Volunteer added: " + vid);
    }

    // ------------------- ADD REFUGEE -------------------
    static void addRefugee(Scanner sc) throws SQLException {
        String rid = generateID("refugees","rid","R");
        System.out.print("Name: "); String name = sc.nextLine();
        System.out.print("Gender (M/F): "); String r_gender = sc.nextLine();
        System.out.print("DOB ((DD-MM-YY)): "); String r_dob = sc.nextLine();
        System.out.print("Country of Origin: "); String country = sc.nextLine();
        System.out.print("Status: "); String r_status = sc.nextLine();
        System.out.print("Registration date (DD-MM-YY): "); String registration_date = sc.nextLine();


        PreparedStatement ps = conn.prepareStatement(
            "INSERT INTO refugees(rid,r_name,r_gender,r_dob,country_of_origin,r_status,registration_date) VALUES(?, ?, ?, TO_DATE(?, 'DD-MM-YY'), ?,?,TO_DATE(?, 'DD-MM-YY'))");
        ps.setString(1, rid); ps.setString(2, name); ps.setString(3, r_gender);
        ps.setString(4, r_dob); ps.setString(5, country);ps.setString(6,r_status);ps.setString(7,registration_date); 
        ps.executeUpdate();

        // Contacts
        while(true){
            System.out.print("Add contact number? (Y/N): "); String ans = sc.nextLine();
            if(ans.equalsIgnoreCase("N")) break;
            System.out.print("Phone: "); String ph = sc.nextLine();
            PreparedStatement psContact = conn.prepareStatement("INSERT INTO refugee_contact_info(rid,r_phno) VALUES(?, ?)");
            psContact.setString(1, rid); psContact.setString(2, ph);
            psContact.executeUpdate();
        }

        // Skills
        while(true){
            System.out.print("Add skill? (Y/N): "); String ans = sc.nextLine();
            if(ans.equalsIgnoreCase("N")) break;
            String rs_id = generateID("refugee_skills","rs_id","RS");
            System.out.print("Skill Name: "); String skill = sc.nextLine();
            System.out.print("Service ID (S001..): "); String sid = sc.nextLine();
            PreparedStatement psSkill = conn.prepareStatement(
                "INSERT INTO refugee_skills(rs_id,rid,skills,sid) VALUES(?, ?, ?, ?)");
            psSkill.setString(1, rs_id); psSkill.setString(2, rid); psSkill.setString(3, skill); psSkill.setString(4, sid);
            psSkill.executeUpdate();
        }

        // Requests
        while(true){
            System.out.print("Add request? (Y/N): "); String ans = sc.nextLine();
            if(ans.equalsIgnoreCase("N")) break;
            String rq_id = generateID("request","reqid","RQ");
            System.out.print("Request Description: "); String desc = sc.nextLine();
            System.out.print("Service ID (S001..): "); String sid = sc.nextLine();
            PreparedStatement psReq = conn.prepareStatement(
                "INSERT INTO request(reqid,req_description,sid,rid) VALUES(?, ?, ?, ?)");
            psReq.setString(1, rq_id); psReq.setString(2, desc); psReq.setString(3, sid); psReq.setString(4, rid);
            psReq.executeUpdate();
        }

        System.out.println("✅ Refugee added: " + rid);
    }

    // ------------------- ASSIGN VOLUNTEER TO NGO -------------------
    static void assignVolunteerToNGO(Scanner sc) throws SQLException {
        System.out.print("NGO ID (N001..): "); String nid = sc.nextLine();
        System.out.print("Volunteer ID (V001..): "); String vid = sc.nextLine();
        PreparedStatement ps = conn.prepareStatement("INSERT INTO manage(nid,vid) VALUES(?, ?)");
        ps.setString(1, nid); ps.setString(2, vid); ps.executeUpdate();
        System.out.println("✅ Volunteer " + vid + " assigned to NGO " + nid);
    }

    // ------------------- AUTO MATCH -------------------
    static void autoMatch() throws SQLException {
        // Get all unmatched refugee-volunteer pairs by service category
        Statement st = conn.createStatement();
        ResultSet rsPairs = st.executeQuery("""
            SELECT r.rid, v.vid
            FROM refugees r
            JOIN refugee_skills rs ON r.rid=rs.rid
            JOIN volunteer_skills vs ON rs.sid=vs.sid
            JOIN volunteers v ON vs.vid=v.vid
            WHERE NOT EXISTS (SELECT 1 FROM match m WHERE m.rid=r.rid AND m.vid=v.vid)
        """);

        while(rsPairs.next()){
            String rid = rsPairs.getString("rid");
            String vid = rsPairs.getString("vid");
            String mid = generateID("match","mid","M");

            PreparedStatement ps = conn.prepareStatement("INSERT INTO match(mid,rid,vid) VALUES(?, ?, ?)");
            ps.setString(1, mid); ps.setString(2, rid); ps.setString(3, vid);
            ps.executeUpdate();
            System.out.println("✅ Match created: " + mid + " (Refugee " + rid + " - Volunteer " + vid + ")");
        }
    }

    // ------------------- VIEW TABLE -------------------
    static void viewTable(Scanner sc) throws SQLException {
        System.out.print("Enter table name: "); String t = sc.nextLine();
        t=t.toUpperCase();
        Statement st = conn.createStatement();
        ResultSet rs = st.executeQuery("SELECT * FROM "+"SYSTEM."+t);
        ResultSetMetaData md = rs.getMetaData();
        int cols = md.getColumnCount();

        System.out.println("---- " + t + " ----");
        for(int i=1;i<=cols;i++) System.out.print(md.getColumnName(i) + "\t");
        System.out.println("\n---------------------");

        while(rs.next()){
            for(int i=1;i<=cols;i++) System.out.print(rs.getString(i) + "\t");
            System.out.println();
        }
    }
}

