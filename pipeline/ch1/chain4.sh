cd ~/handoff/jnb99_pipeline/ch1
while pgrep -f chain2.sh >/dev/null; do sleep 20; done
for n in N3 N1; do
  nice -n 5 python3 -I engine.py $n full > /tmp/r4_$n.log 2>&1 && python3 -I mix.py $n >> /tmp/r4_$n.log 2>&1 && echo "$n redo finished $(date +%H:%M)" >> /tmp/chain2.log
done
