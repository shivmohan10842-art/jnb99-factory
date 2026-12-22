cd ~/handoff/jnb99_pipeline/ch1
while pgrep -f chain2.sh >/dev/null; do sleep 20; done
nice -n 5 python3 -I engine.py N3 full > /tmp/r3_N3.log 2>&1 && python3 -I mix.py N3 >> /tmp/r3_N3.log 2>&1 && echo "N3 redo finished $(date +%H:%M)" >> /tmp/chain2.log
