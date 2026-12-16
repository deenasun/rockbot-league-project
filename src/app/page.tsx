import type { ReactNode } from "react";
import Image from "next/image";
import { getAssetPath } from "@/shared";

const repo = "https://github.com/deenasun/rockbot-league";
const file = (path: string) => `${repo}/blob/main/${path}`;

const sections = [
  ["introduction", "Introduction"],
  ["design", "Design"],
  ["implementation", "Implementation"],
  ["results", "Results"],
  ["conclusion", "Conclusion"],
  ["team", "Team"],
  ["materials", "Additional Materials"],
] as const;

function Section({ id, children }: { id: (typeof sections)[number][0]; children: ReactNode }) {
  const index = sections.findIndex(([key]) => key === id);
  return (
    <section id={id} className="space-y-5 scroll-mt-16">
      <h2 className="text-3xl font-bold tracking-tight border-b border-accent pb-3">
        {index + 1}. {sections[index][1]}
      </h2>
      {children}
    </section>
  );
}

function Sub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <h3 className="text-lg font-semibold">{title}</h3>
      {children}
    </div>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-1">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="underline">
      {children}
    </a>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-accent pt-3 space-y-2">
      <h4 className="text-lg font-bold">{title}</h4>
      <div className="text-sm leading-6 text-muted space-y-2">{children}</div>
    </div>
  );
}

// Click a figure to open it at full size.
function Figure(props: { src: string; width: number; height: number; caption?: string; alt?: string; narrow?: boolean }) {
  const { src, width, height, caption, alt, narrow } = props;
  return (
    <figure className={narrow ? "max-w-sm mx-auto space-y-2" : "space-y-2"}>
      <a href={getAssetPath(src)}>
        <Image src={getAssetPath(src)} alt={alt ?? caption ?? ""} width={width} height={height} className="w-full h-auto border-2 border-accent" />
      </a>
      {caption && <figcaption className="text-sm opacity-70 text-center">{caption}</figcaption>}
    </figure>
  );
}

function Video({ name, caption }: { name: string; caption: string }) {
  return (
    <figure className="space-y-2">
      <video
        src={getAssetPath(`/videos/${name}.mp4`)}
        poster={getAssetPath(`/videos/${name}.jpg`)}
        controls
        playsInline
        preload="none"
        aria-label={caption}
        className="w-full h-auto rounded"
      />
      <figcaption className="text-sm opacity-70 text-center">{caption}</figcaption>
    </figure>
  );
}

const parts = [
  ["Champion Breakaway Mini Soccer Set (orange goal)", "https://www.target.com/p/champion-breakaway-mini-soccer-set-orange/-/A-94472963", "19.99"],
  ["Outdoor pickleball balls with 40 holes", "https://www.amazon.com/FASIUCHOI-Pickleballs-Durability-Pickleball-Visibility/dp/B0D9LQCZRZ", "7.99"],
];

function Parts() {
  return (
    <table className="w-full text-left text-sm border-collapse">
      <thead>
        <tr className="border-b border-foreground/20">
          <th className="py-2 pr-4">Purchased item</th>
          <th className="py-2 pr-4">Quantity</th>
          <th className="py-2">Unit price</th>
        </tr>
      </thead>
      <tbody>
        {parts.map(([name, url, price]) => (
          <tr key={name} className="border-b border-foreground/10">
            <td className="py-2 pr-4">
              {url ? <A href={url}>{name}</A> : name}
            </td>
            <td className="py-2 pr-4">1</td>
            <td className="py-2">{price === "\u2014" ? price : `$${price}`}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Home() {
  return (
    <>
      <header className="relative w-full h-[min(70vh,32rem)] min-h-80">
        <Image src={getAssetPath("/images/cover.jpg")} alt="TurtleBots playing soccer" fill preload sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 max-w-3xl mx-auto px-6 pb-8 space-y-2 text-white">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">Rockbot League</h1>
          <p className="text-lg">EECS 106A · Fall 2026 · Team 29</p>
          <p>Jai Sharma · Deena Sun · Karina Anders</p>
          <a href={repo} className="inline-block mt-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white">
            Code on GitHub
          </a>
        </div>
      </header>

      <nav className="sticky top-0 z-10 border-b border-foreground/10 bg-background/90 backdrop-blur">
        <div className="max-w-3xl mx-auto flex gap-5 overflow-x-auto whitespace-nowrap px-6 py-3 text-sm font-medium">
          {sections.map(([id, title]) => (
            <a key={id} href={`#${id}`} className="hover:text-accent">
              {title}
            </a>
          ))}
        </div>
      </nav>

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-10 space-y-12">
        <Section id="introduction">
          <Sub title="End goal">
            <p>
              Rockbot League is a game where a TurtleBot3 finds a ball and pushes it into a goal.
              The TurtleBot can find and score a goal from any position on the field. This task is
              accomplished with sensing through an overhead camera combined with ArUco tags marking the
              field and robot. Planning is done with a flow model trained on simulated
              demonstrations in a MuJoCo environment.
            </p>
          </Sub>
          <Sub title="Why it is interesting">
            <p>
              Scoring a goal is a harder problem than it looks. The TurtleBot must get behind the ball,
              line up with the goal, and push it from <em>any</em> starting position on the field.
              We also needed to account for the dynamics of a rolling ball in real time.
              This brings together sensing, planning, and actuation: we track
              the robot, ball, and goal with an overhead camera, plan the next poses with a flow
              model, and send velocity commands that the robot can actually follow. We also wanted to
              apply our interest in deep learning and flow matching to a physical robotics project.
            </p>
          </Sub>
          <Sub title="Real-world applications">
            <p>
              The same ideas apply to robots that move objects by pushing them instead of gripping
              them, such as in warehouses, and to mobile robots that use overhead cameras to know
              where everything is. Responding to a ball and other players is also a step toward
              robots that work safely alongside people.
            </p>
          </Sub>
        </Section>

        <Section id="design">
          <Sub title="Design criteria and desired functionality">
            <List
              items={[
                "Use real-time trajectory tracking to build self-driving robot.",
                "Apply computer vision techniques to detect a ball and goal via an overhead camera.",
                "Train a flow model to predict the future states of the field and steer the TurtleBot.",
                "Design an autonomous program that is robust and flexible enough to score a goal with the ball from arbitrary starting configurations on a 2.0 x 1.5 m field.",
                "Stretch goal: program the TurtleBot to detect a human player and respond in real-time to the human player’s movement, ball passes, and defense.",
              ]}
            />
          </Sub>
          <Sub title="Our design">
            <p>Train and steer a TurtleBot to score a goal from any position on the field.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card title="Sensing">
                <p>Overhead camera finds the robot and corners of field by ArUco tag. The ball and goal are detected by color</p>
              </Card>
              <Card title="Planning">
                <p>Flow model plans next poses</p>
              </Card>
              <Card title="Actuation">
                <p>Navigator checks each plan and tracks it, sending velocity commands</p>
              </Card>
              <Card title="Hardware">
                <p>TurtleBot3 on a 2.0 x 1.5 m field, Logitech C922 overhead camera, ArUco tags, and a 3D-printed pusher</p>
              </Card>
            </div>
            <Figure src="/images/field.jpg" width={1600} height={1206} caption="Field and Robot Setup" />
          </Sub>
          <Sub title="Design choices and trade-offs">
            <List
              items={[
                "Training examples: we first planned to drive the robot by keyboard about 150 times. Instead, a program drove it in simulation, which gives many more examples, but the simulator does not perfectly match the real field.",
                "Backup planner: we considered a pre-trained vision-language-action model and the Lab 4 navigation stack. The system falls back to a simple geometric planner.",
                "Flow matching vs. regression: the regression model had lower waypoint error on held-out data (1.2 vs. 1.7 cm) but scored less often in closed-loop simulation.",
              ]}
            />
            <p>
              We used an overhead camera to see the full field state. With a camera on the robot, we
              would only see the field in front of the robot. We need to see the robot position with
              respect to the ball, goal, and corners at all times for flow model path planning.
            </p>
            <p>The V-shaped guide shields the camera, holds the ball, and pushes the ball straighter.</p>
          </Sub>
          <Sub title="Robustness, durability, and efficiency">
            <List
              items={[
                "Robust checks in the navigator node: stale state, safety limits exceeded, invalid sideways movements, collisions, etc.",
                "Prepare fallbacks: backoff plan when the robot gets stuck, geometry_planner fallback if the flow model fails.",
                "Adjusted camera contrast to make the ArUco tags stand out in different lighting conditions and improve the robustness of camera sensing.",
              ]}
            />
            <p>
              The mounts held up well with tape, and the 3D print for the V-shaped attachment was
              very durable. The planner replans 5 times per second, and the robot is limited to
              0.22 m/s.
            </p>
          </Sub>
        </Section>

        <Section id="implementation">
          <Sub title="Hardware and parts">
            <p>
              We used one TurtleBot3 Burger robot equipped with LiDAR, encoders, Raspberry Pi, and
              9-axis IMU. For full-field state information, we used a wide-view Logitech C922 camera
              mounted about 2m above the field. The field is defined by 4 ArUco tags on the corners of
              the field, a tag on top of the robot, a distinctly colored ball, a small goal, and a
              v-shaped bumper attached to the front of the robot so it can handle the ball
              effectively.
            </p>
            <List
              items={[
                "TurtleBot3",
                "Logitech C922 camera mounted on a tripod (88\u201d maximum height, borrowed from the 106A lab)",
                "ArUco tags: 4 define field bounds, 1 for robot tracking",
              ]}
            />
            <Figure src="/images/robot.jpg" width={900} height={1200} caption="TurtleBot3 Burger with ArUco tag and V-shaped pusher" narrow />
            <Parts />
          </Sub>
          <Sub title="Software">
            <p><strong>Sensing</strong> (state_tracker: estimates the current state of the game)</p>
            <List
              items={[
                "Calibration: overhead camera calibrated with checkerboards.",
                "Homography: field frame defined by four corner ArUco tags, origin at center and +x towards the goal.",
                "Robot: ArUco tag on top with measured offset to the axle.",
                "Ball and goal: color thresholds, shape checks for ball size and goal width.",
                "Estimator: combines camera data with odometry and IMU to estimate robot, ball, and goal poses plus cached state history so robot continues moving in the case of a brief drop in tracking.",
              ]}
            />
            <p><strong>Planning</strong> (planner: proposes a short-term trajectory for the TurtleBot)</p>
            <p>
              Every 0.2s, the planner takes in the current state (i.e. the current TurtleBot pose,
              the ball position + velocity, the goal) and predicts the next 8 desired robot poses,
              spaced 0.25s apart. The navigator receives up to 5 plans per second, so it can continuously
              steer the TurtleBot with the latest trajectory.
            </p>
            <List
              items={[
                "Geometric planner: robot gets behind the ball, lines up with the goal and then pushes the ball forward. Initial concept and backup planner.",
                "Flow model planner: Samples 16 plans and selects the one that sends the ball closest to the goal (evaluated by a push model). Trained in simulation on scripted demonstrations.",
              ]}
            />
            <p><strong>Actuation</strong> (navigator: validates and continuously tracks the desired trajectory)</p>
            <List
              items={[
                "Navigator: filters out stale or infeasible plans, keeps the robot within field bounds, limits speed and acceleration.",
                "Tracking: Kanayama controller steers the robot along the plan by incorporating feedforward control based on desired linear and angular velocities and proportional error corrections. It also scales down commands that exceed limits.",
                "Output: a cmd_vel twist",
              ]}
            />
            <p>
              The <strong>recorder</strong> node saves attempts for training. All four nodes start
              from <A href={file("ros2_ws/src/rockbot_ros/launch/bringup.launch.py")}>bringup.launch.py</A> and
              pass <A href={`${repo}/tree/main/ros2_ws/src/rockbot_interfaces/msg`}>two custom messages</A>,
              GameState and TimedTrajectory. The robot does not move unless motion is explicitly
              enabled.
            </p>
            <Figure src="/images/system.jpg" width={1800} height={1186} caption="System Diagram" />
          </Sub>
          <Sub title="Simulation and training">
            <p>Runs the same estimator and navigator code as the real robot.</p>
            <List
              items={[
                "Pretrained on simulated demonstrations in a MuJoCo environment",
                "Flow model: 3 layer MLP, with dimension 512 per layer",
                "Input: field state (robot (x, y, θ), ball (x, y), ball velocity, goal position, defender if present, timestep)",
                "Starts with a noisy input of 32 numbers (8 poses, 4 numbers per pose)",
                "Output: velocity for the 8 poses",
                "During inference, we integrate the flow model’s velocity over 10 Euler steps to get waypoints that represent the next 8 robot poses over the next 0.25, 0.5, … 2s",
              ]}
            />
            <p>Simulated scenes: Kickoff, Facing away, Wrong side, Defender, Corner.</p>
            <List
              items={[
                "Scripted expert: 200 runs + mirrored copies",
                "Dataset: field state → next 8 poses",
                "Flow matching trains the network",
                "flow-v1: saved trained model checkpoint",
              ]}
            />
            <Figure src="/images/simulation.jpg" width={595} height={334} caption="Simulation" />
            <Figure src="/images/training.jpg" width={2048} height={803} caption="Flow Model Planner (Training)" />
            <Figure src="/images/inference.jpg" width={2048} height={794} caption="Flow Model Planner (Inference)" />
          </Sub>
          <Sub title="How the complete system works">
            <ol className="list-decimal pl-6 space-y-1">
              <li>The state tracker finds the field, robot, ball, and goal from the overhead camera, and combines this with odometry and IMU data.</li>
              <li>Every 0.2 s, the planner turns that state into a timed trajectory of the next 8 robot poses.</li>
              <li>The navigator checks the plan against the field bounds, speed limits, and LiDAR scan, then sends velocity commands.</li>
              <li>The loop repeats as the robot gets behind the ball and pushes it toward the goal. If it gets stuck, it backs off and replans.</li>
            </ol>
          </Sub>
        </Section>

        <Section id="results">
          <Sub title="Performance">
            <p>Goals scored on 100 new sim starts: flow matching 89%, regression (MSE) 81%.</p>
            <p>We trained the same network two ways, and found the flow model performed better!</p>
            <p>
              On the real field, the TurtleBot scored starting from the goal, any corner, or in the middle of the field, both when it was facing the goal or away from it.
              The TurtleBot was able to score in cases where the ball was between itself and the goal, or when it was between the ball and the goal.
              When we placed a water bottle as an obstacle, the TurtleBot successfully navigated around it to score.
            </p>
          </Sub>
          <Sub title="Videos and pictures">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Video name="start-from-goal" caption="Starting from the goal" />
              <Video name="turn-from-corner" caption="Turn around from the corner" />
              <Video name="straight-from-corner" caption="Straight-on from corner" />
            </div>
            <Video name="repeated-goals" caption="Repeated goals, then around a water bottle (4× speed)" />
          </Sub>
        </Section>

        <Section id="conclusion">
          <Sub title="Results against design criteria">
            <List
              items={[
                "Detection: met. The overhead camera tracks the robot, ball, and goal.",
                "Flow model: met. It plans the robot's poses, with the geometric planner as a fallback.",
                "Arbitrary starting positions: shown from several starts in the demo videos.",
                "Stretch goal (responding to a human player): reached. The robot responded to passes and stopped when the player blocked it.",
              ]}
            />
          </Sub>
          <Sub title="Difficulties and lessons learned">
            <List
              items={[
                "We chose to use offsets from the current position as the labels the flow model should learn rather than absolute poses. Offsets are smaller numbers with smaller variance ⇒ more stable learning. This also meant that the same target maneuver (e.g. \"drive 10cm forward while curving left\") has the same label as long as the robot has the same relative position to the ball, which is easier to learn because there are many rollouts that teach the model this maneuver.",
                "Leverage batched inference to work around stuck positions: the flow model predicts 16 candidate plans in each forward pass we can score + validate many at a time, rather than have the robot get stall in a single position as we sample and test one plan at a time. An advantage we found with using a flow model, which starts from random noise to predict velocities, is that the non-determinism can help the robot more easily escape degenerate cases! A deterministic planner might get stuck in certain situtations (e.g. if the robot is too close to a boundary to turn without going out of bounds) because it can only produce the same trajectory given the current field state every time even if the trajectory is invalid. Whereas with enough time, a non-deterministic flow model can generate a previously untried plan that lets the robot navigate out of a tricky spot.",
                "Increasing camera sensitivity to detect hard-to-see tags: sometimes, the ArUco tags could not be reliably detected by the overhead camera. Common causes for this failure were when the lighting changed in the lab or when the tags were printed with faint ink. These problems were exacerbated for tags on the far corners of the field, which already were very small in the camera capture. We increased the camera's exposure to make the black tags stand out more sharply against the white background and the gray carpet. This improved our camera's ability to detect the field's markers and rectify the field.",
                "Storing past field states in case of data loss: since the camera is at an angle rather than directly overhead, parts of the field will occasionally become blocked or covered (e.g. a passerby or the robot itself might temporarily block a corner tag). At first, the planner would halt and not be able to make any more plans without all 4 corners, the robot, the ball, and the goal being visible at all times. We instead kept a cache of the most recently seen states so that the pipeline can continue even if a few keypoints briefly drop out.",
                "Elevating the robot's ArUco tag so that it wouldn't be blocked by its LiDAR: another problem we encountered as a result of the camera being slightly angled rather than directly overhead is that in certain positions, the robot's own spinning LiDAR would block the existing wood-printed ArUco tag. To solve this, we built a cardboard platform that could elevate the ArUco tag above the LiDAR. We also updated our code so that it correctly accounted for the tag's new position to determine the true center of the robo and so that the LiDAR obstacle detection code wouldn't accidentally count the ArUco tag attachment as a blocker."

              ]}
            />
          </Sub>
          <Sub title="Flaws and future improvements">
            <List
              items={[
                "Planner and navigator nodes don’t take into account the robot’s V-shaped pusher, so they don’t leverage using the robot’s pusher to bat/kick.",
                "The planner sometimes struggles in field states that are out of its training distribution.",
                "The robot cannot yet plan a path around a player.",
                "Additional players/moving defenders to create a competitive game.",
                "Planning to receive a moving pass from a human player.",
                "Train flow model on more advanced trajectories (e.g. reversing when start position is in front of ball, using pusher to “kick” ball into goal) to speed up time-to-goal.",
              ]}
            />
          </Sub>
        </Section>

        <Section id="team">
          <div className="grid gap-4 sm:grid-cols-3">
          <Card title="Jai Sharma">
            <p>
              I’m a 4th-year undergrad in EECS at Berkeley. I research diffusion models, flow
              models, and reinforcement learning at BAIR. In CS 185, I trained action-chunking robot
              policies with flow matching and worked on flow based Q learning. Within robotics, I am
              most interested in flow-based policies, world models, and RL for control.
            </p>
            <p><strong>Contributions:</strong> developed the flow model, worked on the MuJoCo simulation, and worked on integration and debugging.</p>
          </Card>
          <Card title="Deena Sun">
            <p>
              I’m a 4th-year undergrad studying EECS + Business at Berkeley. Most of my past
              experience is in AI/ML, including having taken CS 180/182/189, researching at BAIR,
              and working on multi-modal models during internships. Within robotics, I am most
              interested in world models, flow matching, and computer vision!
            </p>
            <p><strong>Contributions:</strong> built the navigator, and worked on integration and debugging.</p>
          </Card>
          <Card title="Karina Anders">
            <p>
              I’m a 4th-year undergrad studying CS + DS at Berkeley. Most of my past experience is in
              electrical engineering and software integration for electric racecars. Within robotics,
              I’m most interested in world models and hardware/software integration.
            </p>
            <p><strong>Contributions:</strong> integration and debugging.</p>
          </Card>
          </div>
        </Section>

        <Section id="materials">
          <List
            items={[
              <A key="repo" href={repo}>Source code repository</A>,
              <A key="launch" href={file("ros2_ws/src/rockbot_ros/launch/bringup.launch.py")}>ROS 2 launch file</A>,
              <A key="sim" href={file("src/rockbot_core/sim/assets/rockbot.xml")}>MuJoCo robot and field model</A>,
              <A key="cad" href={file("hardware/ball_guide.stl")}>CAD: V-shaped ball guide (STL)</A>,
              <A key="tb3" href="https://emanual.robotis.com/docs/en/platform/turtlebot3/features/">TurtleBot3 specifications</A>,
              <A key="c922" href="https://support.logi.com/hc/en-us/articles/17368770389655-C922-Pro-Stream-Webcam-Technical-Specifications">Logitech C922 specifications</A>,
            ]}
          />
        </Section>
      </main>

      <footer className="w-full max-w-3xl mx-auto px-6 py-8 space-y-4">
        <Image src={getAssetPath("/burger_turtlebot.jpg")} alt="TurtleBot3 Burger" width={100} height={100} />
        <p>Jai Sharma · Deena Sun · Karina Anders</p>
      </footer>
    </>
  );
}
