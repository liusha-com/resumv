import { examples } from '../../data/content';
import type { APIRoute } from 'astro';
export function getStaticPaths(){return examples.map(role=>({params:{slug:`${role.slug}-template`},props:{role}}));}
export const GET: APIRoute = ({props}) => {
 const {role:r}=props;
 const text=r.slug==='nursing-student' ? `NURSING STUDENT RESUME TEMPLATE

[Your name]
[Email] | [Phone] | [City, State]

EDUCATION
[Degree] | [School] | [Expected graduation]

SUPERVISED CLINICAL ROTATIONS
[Unit or specialty] | [Facility] | [Dates] | [Verified hours]
- [Task you performed under supervision and how you used feedback]
- [Communication or documentation responsibility, without patient identifiers]

SIMULATION AND PROJECTS
[Skills lab or course] | [Date]
- [Scenario, your role and what you improved]

SKILLS
[Skills you can demonstrate and where you practiced them]

CERTIFICATIONS
[Credential earned, issuer and expiration date]

OTHER EXPERIENCE
[Job or volunteer role, organization and dates]
- [Example of teamwork, service or organization]

Remove these instructions, unused sections and all prompts before applying.
Keep simulated work distinct from clinical care. Omit any license you have not received.` : `${r.title.toUpperCase()} RESUME TEMPLATE\n\n[Your name]\n[Email] | [Phone] | [Location]\n\nSUMMARY\n[Your relevant strengths and evidence]\n\nSKILLS\n[Skills you can demonstrate]\n\nEXPERIENCE\n[Title] - [Organization] - [Dates]\n- [Action, context, and supported result]\n- [Relevant responsibility and scope]\n\nPROJECTS\n[Project name and your contribution]\n\nEDUCATION\n[Qualification, institution, completion status]\n\nCREDENTIALS (if relevant)\n[Exact credential, issuer, date/status]\n\nFILLING NOTES - REMOVE BEFORE APPLYING\n${r.focus}\nAvoid: ${r.avoid}\nDelete every bracketed prompt and unused section before submitting.`;
 return new Response(text+'\n',{headers:{'Content-Type':'text/plain; charset=utf-8','X-Robots-Tag':'noindex'}});
};
